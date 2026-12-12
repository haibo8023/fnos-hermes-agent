#!/bin/bash
# ═══════════════════════════════════════════════════════════════════
# 重打 venv-bundle.tar.gz（用当前 hermes-src 做 editable 安装）
#
# 为什么需要这个脚本
# ------------------
# bundle 里 site-packages/__editable__*finder.py 的 MAPPING 是**安装时**从源码树
# 快照出来的静态映射。只换 hermes-src（升级解压 bundle、热补丁只覆盖 app/）不会
# 重建它 → 1.0.0.04 现场是 64/121，缺 57 个顶层模块（hermes_dir_acl / approval /
# bots / browser / speech / hermes_state_* …），gateway.platforms.* 全部
# ModuleNotFoundError。运行期已由 00-hermes-src.pth 兜底（install/upgrade 回调 +
# monitor 启动守卫），本脚本是根治：让 bundle 自己就是完整的。
#
# 产出
# ----
#   fpk/venv-bundle.tar.gz   布局 venv/ + python/（自带 CPython 3.14，不依赖系统 Python）
#
# 用法
# ----
#   bash scripts/build-venv-bundle.sh [--out PATH] [--src DIR] [--index URL]
#                                     [--wheelhouse DIR] [--keep]
#     --out        输出路径（默认 fpk/venv-bundle.tar.gz）
#     --src        源码树（默认 app/hermes-src）
#     --index      PyPI 索引（默认官方；国内/慢网用 https://mirrors.aliyun.com/pypi/simple/）
#     --wheelhouse 本地 wheel 目录（离线安装，最快最稳；配合 uv.lock 里的精确版本）
#     --keep       保留工作目录（排障用）
#
# 关键约束（都是踩过的坑）
# ------------------------
# 1) 必须用本仓库的 hermes-src 安装：editable 映射就是这棵树的快照（脚本会复制到
#    工作目录再装，避免在受控源码树里留 egg-info）。
# 2) 依赖走 uv.lock（--frozen）：PyPI 上 browser-harness 的元数据钉 pillow==12.3.0，
#    与本项目 pillow==13.0.0 冲突，`uv pip install .[all]` 根本解析不出来；锁文件自洽。
# 3) 打包前把构建机绝对路径改写成 fnOS 标准部署路径（/vol1/@appcenter/...、
#    /vol1/@apphome/.../data/{venv,python}）；install_callback 会再按实际安装位置重写
#    （支持 /vol2 等）。
# 4) 装完必须真导入一次平台插件与 1.0 新模块 —— CI 旧冒烟用 PYTHONPATH 塞源码根，
#    恰好掩盖了 MAPPING 缺模块，这是 1.0.0.04 一路放行到真机的直接原因。
# 5) 收尾用 fpk/bin/hermes_runtime_guard.py --bundle 自检：MAPPING 必须覆盖全部顶层模块。
# ═══════════════════════════════════════════════════════════════════
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

OUT="fpk/venv-bundle.tar.gz"
SRC="app/hermes-src"
INDEX_URL="${UV_INDEX_URL:-}"
WHEELHOUSE=""
KEEP=false
while [ $# -gt 0 ]; do
  case "$1" in
    --out) OUT="$2"; shift 2 ;;
    --src) SRC="$2"; shift 2 ;;
    --index) INDEX_URL="$2"; shift 2 ;;
    --wheelhouse) WHEELHOUSE="$2"; shift 2 ;;
    --keep) KEEP=true; shift ;;
    *) echo "未知参数: $1" >&2; exit 2 ;;
  esac
done

[ -d "$SRC" ] || { echo "✗ 源码树不存在: $SRC" >&2; exit 1; }
SRC_ROOT="$(cd "$SRC" && pwd -P)"

# fnOS 部署路径（install_callback 只认 /vol[0-9]*/@appcenter/... 与 /vol[0-9]*/@apphome/...）
CANON_SRC="/vol1/@appcenter/hermes-agent/hermes-src"
CANON_VENV="/vol1/@apphome/hermes-agent/data/venv"
CANON_PY="/vol1/@apphome/hermes-agent/data/python"

PY_VERSION="3.14"
# 工作目录必须放在纯 ASCII 路径下：uv 解包时对含空格/中文的路径会报
# "failed to create file ...: No such file or directory"（本仓库路径就带空格+中文）。
WORK="${TMPDIR:-/tmp}/hermes-venv-bundle-build"
VENV="$WORK/venv"
SP=""

cleanup() { # 只有整体成功才清理工作目录：失败/被中断时保留现场，且绝不在 tar 期间删除
  local rc=$1
  if [ "$KEEP" = "true" ] || [ "$rc" != "0" ]; then
    echo "工作目录保留：$WORK（rc=$rc）"
  else
    rm -rf "$WORK"
  fi
}
trap 'rc=$?; cleanup "$rc"' EXIT

rm -rf "$WORK"
mkdir -p "$WORK"
export HOME="$WORK/home"
# 缓存默认随工作目录；可 export UV_CACHE_DIR=/tmp/uv-cache 指到本地盘 —— 构建机把仓库放在
# btrfs bounce 挂载上时，uv 并行解压大量小文件偶发 ENOENT（2026-12-12 实测 pillow 轮子
# 报 .tmp*/PIL/_imaging.pyi: No such file or directory），换本地盘可规避；也能让中断后的
# 重跑复用已下载的轮子（工作目录每次重建，本地缓存不动）。
export UV_CACHE_DIR="${UV_CACHE_DIR:-$WORK/uv-cache}"
export UV_PYTHON_INSTALL_DIR="$WORK/python"
export UV_PROJECT_ENVIRONMENT="$VENV"
mkdir -p "$HOME"

# ── uv ──────────────────────────────────────────────────────────────
UV=""
if command -v uv >/dev/null 2>&1; then
  UV="$(command -v uv)"
elif [ -x "$ROOT/fpk/bin/uv" ]; then
  UV="$ROOT/fpk/bin/uv"
else
  echo "── 未找到 uv，尝试官方安装脚本 ──"
  curl -LsSf https://astral.sh/uv/install.sh | sh >/dev/null 2>&1 || true
  for cand in "$HOME/.local/bin/uv" "$HOME/.cargo/bin/uv"; do
    [ -x "$cand" ] && UV="$cand" && break
  done
fi
[ -n "$UV" ] || { echo "✗ 找不到 uv（https://docs.astral.sh/uv/）" >&2; exit 1; }
echo "uv: $UV ($("$UV" --version 2>&1))"

# ── 1. 自带 CPython（与现场 3.14.7 一致；bundle 不依赖系统 python）──
echo "── 安装 CPython ${PY_VERSION} ──"
"$UV" python install "$PY_VERSION"
PYDIR="$(ls -d "$UV_PYTHON_INSTALL_DIR"/cpython-"$PY_VERSION".*-linux-*/ 2>/dev/null | head -1)"
[ -n "$PYDIR" ] || { echo "✗ CPython ${PY_VERSION} 安装失败" >&2; exit 1; }
echo "python: $PYDIR"

# ── 2. 按 uv.lock 安装依赖 + editable 本项目（在副本里装，保持源码树干净）──
echo "── 复制源码树 → $WORK/src ──"
cp -a "$SRC_ROOT" "$WORK/src"

if [ -n "$WHEELHOUSE" ]; then
  # 离线：依赖版本仍以 uv.lock 为准（uv export 展开传递依赖），文件只从本地 wheel 目录取。
  # ⚠ 不能用 `uv sync --find-links`：--frozen 下 uv 仍按 lock 里记录的 pypi.org URL 下载，
  #   慢网会卡几十分钟；pip 接口 + --no-deps 才是真的走本地文件。
  [ -d "$WHEELHOUSE" ] || { echo "✗ wheel 目录不存在: $WHEELHOUSE" >&2; exit 1; }
  # 离线分支不跑 uv sync，venv 必须自己建
  [ -x "$VENV/bin/python3" ] || "$UV" venv --python "${PYDIR}bin/python3.14" "$VENV"
  echo "── uv export（版本来自 uv.lock）──"
  ( cd "$WORK/src" && "$UV" export --frozen --no-dev --extra all --extra voice \
      --format requirements-txt -o "$WORK/reqs.txt" )
  grep -v '^-e \.$' "$WORK/reqs.txt" > "$WORK/reqs-noproj.txt"
  echo "── 离线安装依赖（--no-index --find-links $WHEELHOUSE）──"
  "$UV" pip install --python "$VENV/bin/python3" --no-deps --no-index \
      --find-links "$WHEELHOUSE" -r "$WORK/reqs-noproj.txt"
  # editable 构建要用 venv 里的 setuptools/wheel（--no-build-isolation 不联网）
  echo "── 安装构建后端（setuptools/wheel，来自本地 wheel 目录）──"
  "$UV" pip install --python "$VENV/bin/python3" --no-deps --no-index \
      --find-links "$WHEELHOUSE" setuptools wheel
  echo "── 离线安装本项目（editable）──"
  "$UV" pip install --python "$VENV/bin/python3" --no-deps --no-build-isolation -e "$WORK/src"
  SYNC_ARGS=()
else
  SYNC_ARGS=(sync --frozen --no-dev --extra all --extra voice --python "${PYDIR}bin/python3.14")
fi

if [ -n "$INDEX_URL" ] && [ -z "$WHEELHOUSE" ]; then
  # 第三方镜像的 simple 索引不带 upload-time 元数据，而 pyproject 的
  # `exclude-newer = "3 days"` 是相对时间 → uv 在镜像上会把所有版本判成「未知上传时间」
  # 而全部过滤掉（"No solution found ... filtered by exclude-newer"）。我们用的是
  # `--frozen`（版本全由 uv.lock 决定），这次过滤毫无意义，所以在副本里去掉它。
  sed -i '/^exclude-newer = /d; /^exclude-newer-package = /d' "$WORK/src/pyproject.toml"
  SYNC_ARGS+=(--index-url "$INDEX_URL")
fi
if [ -n "${SYNC_ARGS[*]:-}" ]; then
  echo "── uv ${SYNC_ARGS[*]} ──"
  ( cd "$WORK/src" && "$UV" "${SYNC_ARGS[@]}" )
fi

[ -x "$VENV/bin/python3" ] || { echo "✗ venv 未生成" >&2; exit 1; }
SP="$(ls -d "$VENV"/lib/python3.*/site-packages 2>/dev/null | head -1)"
[ -n "$SP" ] || { echo "✗ venv 无 site-packages" >&2; exit 1; }

# ── 3. 冒烟：真实导入（不带 PYTHONPATH，纯靠 editable 映射）──────────
echo "── 冒烟导入（不设 PYTHONPATH）──"
( cd "$WORK" && HERMES_HOME="$WORK/hermes-home" "$VENV/bin/python3" - <<'PY'
import sys

assert sys.version_info >= (3, 12), ("bundle Python 过旧", sys.version)

import gateway.config, hermes_cli.gateway, agent.context_engine, tools.terminal_tool, cron  # noqa: E402,F401
from gateway.config import Platform  # noqa: E402
import hermes_dir_acl, approval, bots, browser, speech  # noqa: E402,F401

assert Platform.WEIXIN.value == "weixin", "Platform.WEIXIN 兼容层失效"
print("✓ 运行时导入冒烟通过（Python %s）" % sys.version.split()[0])
PY
)

# ── 4. editable 覆盖率自检（改路径之前跑：源码路径还真实存在）────────
echo "── editable 覆盖率自检 ──"
if ! "$VENV/bin/python3" "$ROOT/fpk/bin/hermes_runtime_guard.py" --src "$WORK/src" --venv "$VENV"; then
  echo "✗ editable MAPPING 不完整，拒绝打包（bundle 会缺模块）" >&2
  exit 1
fi

# ── 5. 构建机路径 → 部署路径 ────────────────────────────────────────
# 否则 pyvenv.cfg 的 home、bin/* 的 shebang、editable 映射全指向不存在的构建目录。
echo "── 改写构建机路径 → fnOS 部署路径 ──"
rewrite() { # rewrite <from> <to> <路径...>
  local from="$1" to="$2"; shift 2
  local hit=0 f
  while IFS= read -r -d '' f; do
    sed -i "s|${from}|${to}|g" "$f" 2>/dev/null && hit=$((hit + 1))
  done < <(grep -rlIZ --exclude='*.pyc' --exclude='*.so' -- "$from" "$@" 2>/dev/null || true)
  echo "  ${from} → ${to}（${hit} 个文件）"
}
rewrite "$WORK/src" "$CANON_SRC" "$SP" "$VENV/pyvenv.cfg" "$VENV/bin"
rewrite "$VENV" "$CANON_VENV" "$VENV"
rewrite "$WORK/python" "$CANON_PY" "$VENV"

# uv 在 python/ 下留了一个「稳定别名」绝对符号链接（cpython-3.14-linux-x86_64-gnu →
# cpython-3.14.7-linux-x86_64-gnu）。sed 只改文件内容、改不到**链接目标**，于是构建机路径
# 会原样留在包里（--bundle 自检也看不出来，因为它只读文件内容）→ 部署后 pyvenv.cfg 的
# home 与 venv/bin/python 都指向这个悬空别名。这里按部署路径重指（与上面的内容改写一致）。
while IFS= read -r -d '' link; do
  target="$(readlink "$link")"
  case "$target" in
    "$WORK"/python/*) ln -sfn "${CANON_PY}/${target#"$WORK"/python/}" "$link" ;;
    "$WORK"/*)        ln -sfn "${CANON_VENV}/${target#"$WORK"/}" "$link" ;;
  esac
done < <(find "$WORK/python" "$VENV" -type l -print0 2>/dev/null)

# venv/bin 里指向内置解释器的软链改成部署后的位置（install_callback 也会重连，这里先自洽）
for link in "$VENV"/bin/python*; do
  [ -L "$link" ] || continue
  target="$(readlink "$link")"
  case "$target" in "$WORK"/python/*) ln -sfn "${CANON_PY}/${target#"$WORK"/python/}" "$link" ;; esac
done

# uv 在 python/ 下留了一个「主版本别名」软链（如 cpython-3.14-linux-x86_64-gnu →
# 绝对路径的 cpython-3.14.7-linux-x86_64-gnu）。绝对路径会把构建机路径带进包，
# 改成相对软链（同一个 python/ 目录内，装到哪都能用）。
for alias in "$WORK"/python/cpython-3*-linux-*; do
  [ -L "$alias" ] || continue
  ln -sfn "$(basename "$(readlink -f "$alias")")" "$alias"
done

# uv 的运行期残留（下载临时目录/锁/说明文件）不随包分发
rm -rf "$WORK/python/.temp" "$WORK/python/.lock" "$WORK/venv/.lock" 2>/dev/null || true

# ── 6. 清缓存/编译产物（运行时会重建），并确认没有残留构建路径 ──────
find "$VENV" -name __pycache__ -type d -prune -exec rm -rf {} + 2>/dev/null || true
find "$VENV" -name '*.pyc' -delete 2>/dev/null || true
if grep -rsqI -- "$WORK" "$SP" 2>/dev/null; then
  echo "✗ site-packages 里仍有构建路径残留，取消打包" >&2
  exit 1
fi
# 符号链接目标也要查：`grep -r` 不跟随 symlink，别名链接最容易被漏掉（部署后悬空）
_residual_links="$(find "$VENV" "$WORK/python" -type l -lname "$WORK*" -print 2>/dev/null | sed -n '1,5p')"
if [ -n "$_residual_links" ]; then
  echo "✗ 包内仍有指向构建目录的符号链接，取消打包：" >&2
  printf '%s\n' "$_residual_links" >&2
  exit 1
fi

# ── 7. 打 tar（成员必须以 venv/ python/ 开头：install_callback 用
#       `tar tzf | grep -q '^venv/'` 判新布局，带 ./ 会被当成旧布局）────
echo "── 打包 $OUT ──"
mkdir -p "$(dirname "$OUT")"
tar czf "$OUT.tmp" -C "$WORK" venv python
mv "$OUT.tmp" "$OUT"

# ── 8. 成品自检：bundle 内 MAPPING 必须覆盖全部顶层模块 ──────────────
echo "── 成品自检 ──"
python3 "$ROOT/fpk/bin/hermes_runtime_guard.py" --bundle "$OUT" --src "$SRC_ROOT" \
  || { echo "✗ 成品 bundle 自检未通过" >&2; exit 1; }

echo "✓ $(du -h "$OUT" | cut -f1)  $OUT"
