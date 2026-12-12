#!/bin/bash
# ═══════════════════════════════════════════════════════════════════
# fnos-hermes-agent-web 构建脚本
# 产出（放入 dist/）：
#   1. fnos-hermes-agent_v<ver>.fpk          完整安装包（含内置 venv，全新安装用）
#   2. incremental-<prev>-to-<cur>.tar.gz    增量更新包（tar 解压）
#   3. hot-patch.json                        更新元数据
#
# 依赖：
#   - app/                 本地维护树（server/desktop-app/hermes-src/ui/config，含全部修复）
#   - fpk/                 FPK 骨架（manifest/cmd/config/ICON/wizard）
#   - venv-bundle.tar.gz   内置 venv（从已有部署提取，放 fpk/）
# ═══════════════════════════════════════════════════════════════════
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

# ── 版本解析 ────────────────────────────────────────────────────────
CUR_VERSION="$(cat VERSION | tr -d '[:space:]')"
OFFICIAL_VER="$(echo "$CUR_VERSION" | cut -d. -f1-3)"
BUILD_NUM="$(echo "$CUR_VERSION" | awk -F. '{print $NF}')"

# 上一版本（从 git tag 取最近的非当前 tag）
# 只认「版本 tag」（v<数字>…），排除 venv-bundle-* 之类的载体/工具 tag，
# 否则增量包会以错误的 base 生成（2026-09-23 实测：载体 tag 让上一版变成 env-bundle-0.21.4.1）
PREV_TAG="$(git tag --sort=-creatordate | grep -E '^v[0-9]' | grep -v "^v$CUR_VERSION$" | head -1 || echo "")"
PREV_VERSION="${PREV_TAG#v}"
PREV_VERSION="${PREV_VERSION:-}"

echo "═══ 构建 fnos-hermes-agent $CUR_VERSION ═══"
echo "官方版本: $OFFICIAL_VER | Build: $BUILD_NUM | 上一版: ${PREV_VERSION:-无}"

# ── 目录 ────────────────────────────────────────────────────────────
DIST="dist"
BUILD_DIR="build/$CUR_VERSION"
mkdir -p "$DIST" "$BUILD_DIR"

# ── 前置校验（缺核心组件直接中止，禁止产出残次包）──────────────────
[ -d "app/server" ]      || { echo "✗ 缺少 app/server" >&2; exit 1; }
[ -d "app/desktop-app" ] || { echo "✗ 缺少 app/desktop-app" >&2; exit 1; }
[ -d "app/hermes-src" ]  || { echo "✗ 缺少 app/hermes-src（含本地修复，必须存在）" >&2; exit 1; }
[ -f "app/hermes-src/hermes_cli/web_dist/index.html" ] || { echo "✗ 缺少 app/hermes-src/hermes_cli/web_dist（dashboard 无 npm 环境必须随包分发构建产物，缺失会导致网关连不上）" >&2; exit 1; }
[ -f "fpk/venv-bundle.tar.gz" ] || { echo "✗ 缺少 fpk/venv-bundle.tar.gz" >&2; exit 1; }
[ -d "fpk/cmd" ]         || { echo "✗ 缺少 fpk/cmd" >&2; exit 1; }
[ -f "fpk/config/bootstrap/hermes-version.env" ] || { echo "✗ 缺少 fpk/config/bootstrap/hermes-version.env" >&2; exit 1; }
echo "✓ 前置校验通过"

# ── venv-bundle editable 覆盖自检 ───────────────────────────────────
# 1.0.0.04 事故：bundle 里的 __editable__*finder.py 是**旧版源码树**生成的快照
# （MAPPING 64 项），而 1.0 的 hermes-src 有 121 个顶层模块/包 → 每个装出来的用户
# 都缺 57 个模块（hermes_dir_acl / approval / bots / browser / speech / …），
# gateway.platforms.base 一 import 就 ModuleNotFoundError → 微信/钉钉/QQ/企微/元宝/飞书
# 全部加载失败。bundle 本体（含 editable 元数据）由打包机上的 uv pip install -e 生成，
# 本脚本只做自检：覆盖不全时明确告警，并把运行期兜底机制（00-hermes-src.pth）讲清楚。
# 兜底已在三处生效：install_callback / upgrade_callback 部署后写、monitor 拉起网关前自愈。
echo "── venv-bundle editable 覆盖自检 ──"
GUARD="fpk/bin/hermes_runtime_guard.py"
if command -v python3 >/dev/null 2>&1 && [ -f "$GUARD" ]; then
  set +e
  _guard_out="$(python3 "$GUARD" --bundle fpk/venv-bundle.tar.gz --src app/hermes-src 2>&1)"
  _guard_rc=$?
  set -e
  printf '%s\n' "$_guard_out" | sed 's/^/  /'
  if [ "$_guard_rc" -eq 0 ]; then
    echo "✓ venv-bundle editable 元数据覆盖完整"
  else
    echo "⚠ venv-bundle editable 元数据不全（bundle 由旧版源码树打包）→ 运行期靠 00-hermes-src.pth 兜底"
    echo "  · 兜底写入点：install_callback / upgrade_callback（部署后）+ monitor.js（拉起网关前自愈）"
    echo "  · 根治：用 1.0 源码重打 venv-bundle —— bash scripts/build-venv-bundle.sh（uv sync 后"
    echo "    editable MAPPING 应 >= 顶层模块数；成品自带 3.14 解释器，本自检随之转绿）"
  fi
else
  echo "⚠ 跳过 venv-bundle 自检（无 python3 或缺少 $GUARD）"
fi

# ── 隐私扫描（强制）─────────────────────────────────────────────────
echo "── 隐私扫描 ──"
PRIV_LEAKS="$(grep -rnE 'password[=:][^ ]{4,}|token[=:][A-Za-z0-9_\-.]{12,}|192\.168\.[0-9]{1,3}\.[0-9]{1,3}|10\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}|/vol[0-9]+/@app(home|data)/|sk-[A-Za-z0-9]{20}' app/ fpk/config/ 2>/dev/null | grep -vE '\.pyc|node_modules|app_version|password[:=](password|true|false)|token[:=](token|true|false)' | head -20 || true)"
if [ -n "$PRIV_LEAKS" ]; then
  echo "✗ 隐私扫描发现泄漏："
  echo "$PRIV_LEAKS"
  exit 1
fi
echo "✓ 隐私扫描通过"

# ── 组装应用目录（完整包内容，统一从 app/ 维护树取）────────────────
echo "── 组装应用目录 ──"
APP_STAGE="$BUILD_DIR/app"
rm -rf "$APP_STAGE"
mkdir -p "$APP_STAGE"

# 1. server（后端 monitor/routes 等）
cp -r app/server "$APP_STAGE/server"

# 2. desktop-app（桌面端 Web：web-shim/index/assets，整目录含 i18n）
cp -r app/desktop-app "$APP_STAGE/desktop-app"

# 3. hermes-src（本地维护树，含全部修复；官方上游更新经 sync-upstream 合并进来）
cp -r app/hermes-src "$APP_STAGE/hermes-src"
# 载荷卫生：本地跑过导入/测试会在源码树里留 __pycache__/*.pyc（编译它的解释器版本还可能
# 与设备上的 3.14 不一致），一律不进包 —— 运行时首启会自己生成。
find "$APP_STAGE/hermes-src" -name __pycache__ -type d -prune -exec rm -rf {} + 2>/dev/null || true
find "$APP_STAGE/hermes-src" -name '*.pyc' -delete 2>/dev/null || true
echo "✓ hermes-src 已带入（本地维护树，已剔 __pycache__/*.pyc）"

# 4. ui（dashboard 前端，可选）
if [ -d "app/ui" ]; then
  cp -r app/ui "$APP_STAGE/ui"
  echo "✓ ui 已带入"
fi

# 5. config（bootstrap/privilege/resource 随 app.tgz——
#    install_callback 检查 APP_DIR/config/bootstrap/hermes-version.env）
if [ -d "app/config" ]; then
  cp -r app/config "$APP_STAGE/config"
  echo "✓ config 已带入 app.tgz"
fi
# 5.1 config/prompts（config.yaml 模板 + skills）——fnOS 只处理外层 config 的
#     bootstrap/privilege/resource，prompts 必须随 app.tgz 解压
if [ -d "fpk/config/prompts" ]; then
  mkdir -p "$APP_STAGE/config/prompts"
  cp -r fpk/config/prompts/. "$APP_STAGE/config/prompts/"
  echo "✓ config/prompts 已带入 app.tgz"
fi

# 5.2 版本号文件（升级回调据此判断是否需要重装 venv，必须与 VERSION 官方段一致）
#     fpk/cmd/{upgrade,install}_callback 读 ${APP_DIR}/config/bootstrap/hermes-version.env
#     的 HERMES_VERSION；若该值与 venv 里已装版本相同，回调会打印
#     "hermes OK: <ver> (matches target)" 并直接退出，跳过 uv pip install -e，
#     于是 venv 的 editable 映射停留在旧版（2026-09-23 事故：目标版本被判成 0.21.1
#     → 新源码 import hermes_platform 直接崩，门户/桌面版连不上网关）。
#     这里以 VERSION 为准强制重写，避免 bump 改错文件（build.sh 取 app/config，
#     而历次 bump 改的是 fpk/config/bootstrap/hermes-version.env）。
mkdir -p "$APP_STAGE/config/bootstrap"
if [ -f "fpk/config/bootstrap/hermes-version.env" ]; then
  # shellcheck disable=SC1091
  . "fpk/config/bootstrap/hermes-version.env" || true
fi
if [ "${HERMES_VERSION:-}" != "$OFFICIAL_VER" ]; then
  echo "⚠ hermes-version.env 的 HERMES_VERSION=${HERMES_VERSION:-未设置} ≠ 官方版本 ${OFFICIAL_VER} → 以 VERSION 为准"
fi
{
  echo "# 由 scripts/build.sh 于构建时生成（勿手改）：升级/安装回调据此决定是否重装 venv"
  echo "HERMES_VERSION=${OFFICIAL_VER}"
} > "$APP_STAGE/config/bootstrap/hermes-version.env"
echo "✓ config/bootstrap/hermes-version.env → HERMES_VERSION=${OFFICIAL_VER}"

# 6. 版本写入
echo "$CUR_VERSION" > "$APP_STAGE/VERSION"
if [ -f "fpk/manifest" ]; then
  sed -i "s/^version.*=.*/version               = $CUR_VERSION/" fpk/manifest
fi

# ── 组装完整 FPK ────────────────────────────────────────────────────
echo "── 打包完整 FPK ──"
# FPK 结构：manifest + app.tgz + cmd + config + ICON + LICENSE + wizard
# app.tgz = 应用部署目录（server/desktop-app/hermes-src/ui/config + venv-bundle.tar.gz）
  # 生成 app.tgz（含 venv-bundle）
  APP_TGZ_STAGE="$BUILD_DIR/fpk-app"
  rm -rf "$APP_TGZ_STAGE"
  mkdir -p "$APP_TGZ_STAGE"
  cp -r "$APP_STAGE"/* "$APP_TGZ_STAGE/" 2>/dev/null || true
  VENV_SRC="fpk/venv-bundle.tar.gz"
  cp "$VENV_SRC" "$APP_TGZ_STAGE/"
  echo "✓ 内置 venv 已带入（$(du -sh "$VENV_SRC" | cut -f1)）"
  # 打包 app.tgz
  tar czf "$BUILD_DIR/app.tgz" -C "$APP_TGZ_STAGE" . 2>/dev/null

  # 组装 FPK
  FPK_STAGE="$BUILD_DIR/fpk-out"
  rm -rf "$FPK_STAGE"
  mkdir -p "$FPK_STAGE"
  cp "$BUILD_DIR/app.tgz" "$FPK_STAGE/"
  cp fpk/manifest "$FPK_STAGE/"
  cp -r fpk/cmd "$FPK_STAGE/"
  # 生命周期脚本必须带可执行位：fnOS 应用中心用 fork/exec cmd/main 判断与启停应用，
  # 缺 x 位会报 "fork/exec ... permission denied" → 启动任务失败 10332「本地应用不允许启动」
  # → app 表 status 卡在 start，桌面/应用中心打不开应用（2026-09-29 实测事故）。
  # git 已固化 755（fpk/cmd/*），这里再兜一层，防止检出/复制环节丢位。
  chmod 755 "$FPK_STAGE"/cmd/*
  cp -r fpk/bin "$FPK_STAGE/" 2>/dev/null || true
  # 本地跑过 py_compile/验证脚本会在 fpk/bin 下留 __pycache__，别打进包
  find "$FPK_STAGE/bin" -name __pycache__ -type d -prune -exec rm -rf {} + 2>/dev/null || true
  cp -r fpk/config "$FPK_STAGE/"
  cp fpk/ICON.PNG fpk/ICON_256.PNG fpk/LICENSE "$FPK_STAGE/" 2>/dev/null || true
  cp -r fpk/wizard "$FPK_STAGE/" 2>/dev/null || true

  # 计算 checksum 并更新 manifest
  APP_MD5="$(md5sum "$FPK_STAGE/app.tgz" | awk '{print $1}')"
  sed -i "s/^checksum.*=.*/checksum              = $APP_MD5/" "$FPK_STAGE/manifest"
  echo "app.tgz checksum: $APP_MD5"

  # 打包 FPK
  tar czf "$DIST/fnos-hermes-agent_v${CUR_VERSION}.fpk" \
    -C "$FPK_STAGE" manifest app.tgz cmd config bin ICON.PNG ICON_256.PNG LICENSE wizard 2>/dev/null || \
  tar czf "$DIST/fnos-hermes-agent_v${CUR_VERSION}.fpk" \
    -C "$FPK_STAGE" manifest app.tgz cmd config ICON.PNG ICON_256.PNG LICENSE
  echo "✓ 完整 FPK: $DIST/fnos-hermes-agent_v${CUR_VERSION}.fpk"

# ── 生成增量更新包 ──────────────────────────────────────────────────
echo "── 生成增量更新包 ──"
if [ -n "$PREV_VERSION" ] && [ "$PREV_TAG" != "v$CUR_VERSION" ]; then
  # ⚠ 必须区分「内容变更/新增」与「删除」：2026-10-10 引入 app/desktop-app 整目录刷新后，
  #   旧 dist 的哈希化资源被大量删除，而 git diff --name-only 会把删除项也列出来 → 对删除项 cp
  #   直接 "cp: cannot stat ..." 让整个构建挂掉（CI run 38014730673 实测）。
  CHANGED_FILES="$(git diff --name-only --diff-filter=ACMR "$PREV_TAG" HEAD -- app/ 2>/dev/null || true)"
  DELETED_FILES="$(git diff --name-only --diff-filter=D  "$PREV_TAG" HEAD -- app/ 2>/dev/null || true)"
  if [ -n "$CHANGED_FILES" ] || [ -n "$DELETED_FILES" ]; then
    INC_STAGE="$BUILD_DIR/inc-stage"
    rm -rf "$INC_STAGE"
    mkdir -p "$INC_STAGE"
    # 部署相对路径映射（保留子目录结构；注意 $f 里的路径已含 app/ 前缀，直接剥掉前缀最稳）
    inc_dest() {
      case "$1" in
        app/server/*)      echo "server/${1#app/server/}" ;;
        app/desktop-app/*) echo "desktop-app/${1#app/desktop-app/}" ;;
        app/hermes-src/*)  echo "hermes-src/${1#app/hermes-src/}" ;;
        app/config/*)      echo "config/${1#app/config/}" ;;
        app/ui/*)          echo "ui/${1#app/ui/}" ;;
        app/VERSION)       echo "VERSION" ;;
        *)                 basename "$1" ;;
      esac
    }
    for f in $CHANGED_FILES; do
      if [ ! -f "$f" ]; then
        echo "  ⚠ 跳过当前树中不存在的文件（改名/删除）: $f"
        continue
      fi
      DEST="$INC_STAGE/$(inc_dest "$f")"
      mkdir -p "$(dirname "$DEST")"
      cp "$f" "$DEST"
    done
    if [ -n "$DELETED_FILES" ]; then
      # 应用侧（monitor 的 /api/app/hot-patch）是「解压覆盖」，不会删除文件；
      # 这些残留只占磁盘（浏览器只请求新 index.html 引用的新哈希资源），故仅记录不阻断。
      N_DEL="$(printf '%s\n' "$DELETED_FILES" | wc -l)"
      echo "  · 上一版有 $N_DEL 个文件被删除（残留不影响功能，仅占磁盘）:"
      # 不能用 head：它读够 3 行就关闭管道 → printf 收到 SIGPIPE，
      # 在 set -o pipefail 下整条流水线退出码 1，构建直接失败（2026-10-23 实测）。
      # sed -n '1,3p' 会读完全部输入再输出前 3 行，不产生 SIGPIPE。
      printf '%s\n' "$DELETED_FILES" | sed -n '1,3p' | sed 's/^/      /'
    fi
    tar czf "$DIST/incremental-${PREV_VERSION}-to-${CUR_VERSION}.tar.gz" -C "$INC_STAGE" .
    echo "✓ 增量包: incremental-${PREV_VERSION}-to-${CUR_VERSION}.tar.gz"
  else
    echo "⚠ app/ 无变更，跳过增量包"
  fi
else
  echo "⚠ 无上一版本，跳过增量包（首次发布）"
fi

# ── 生成 hot-patch.json ─────────────────────────────────────────────
echo "── 生成 hot-patch.json ──"
if [ -n "$PREV_VERSION" ] && [ -f "$DIST/incremental-${PREV_VERSION}-to-${CUR_VERSION}.tar.gz" ]; then
  ARCHIVE_MD5="$(md5sum "$DIST/incremental-${PREV_VERSION}-to-${CUR_VERSION}.tar.gz" | awk '{print $1}')"
  cat > "$DIST/hot-patch.json" << JSONEOF
{
  "version": "$CUR_VERSION",
  "base_version": "$PREV_VERSION",
  "archive": "incremental-${PREV_VERSION}-to-${CUR_VERSION}.tar.gz",
  "archive_md5": "$ARCHIVE_MD5",
  "files": []
}
JSONEOF
  echo "✓ hot-patch.json 已生成"
else
  echo "⚠ 无增量包，hot-patch.json 跳过"
fi

echo ""
echo "═══ 构建完成 ═══"
ls -la "$DIST/" 2>/dev/null || true
