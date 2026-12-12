#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════
# fpk 1.0.0.04 缺陷修复验证（离线可跑，等价于现场 verify.sh 的可复现版本）
#
#   §1 静态检查：bash/node/python 语法 + workflow YAML
#   §2 问题2（Platform 静态属性）：先用「未打补丁的 config.py」复现 AttributeError，
#      再验证补丁后 Platform.WEIXIN/DINGTALK/... 可用、内置集合仍是 16、动态伪成员
#      也拿到类属性（Python 3.12+ 的 EnumMeta.__getattr__ 已移除）
#   §3 问题1（editable 元数据缺 57 个顶层模块）：用真实 hermes-src 造一个「旧版
#      editable 安装」的 venv，复现 ModuleNotFoundError，再跑运行时守卫写
#      00-hermes-src.pth 后验证可导入（幂等）
#   §4 venv-bundle 自检（build.sh / CI 用的 --bundle 模式）：旧 bundle 判 stale，
#      带 .pth 的 bundle 判 fallback
#   §5 接线检查：install/upgrade 回调、monitor 启动守卫、build.sh、CI 都接到位
#
# 用法：bash scripts/verify-fpk-fixes.sh
# 退出码：0 = 全部通过；1 = 有失败项（明细见输出）
# ═══════════════════════════════════════════════════════════════════
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

PASS=0
FAIL=0
SKIP=0
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

ok()   { PASS=$((PASS + 1)); printf '  \033[32m✓\033[0m %s\n' "$1"; }
bad()  { FAIL=$((FAIL + 1)); printf '  \033[31m✗\033[0m %s\n' "$1"; }
skip() { SKIP=$((SKIP + 1)); printf '  \033[33m-\033[0m %s\n' "$1"; }
sec()  { printf '\n\033[1m%s\033[0m\n' "$1"; }

SRC="$ROOT/app/hermes-src"
GUARD="$ROOT/fpk/bin/hermes_runtime_guard.py"

# ───────────────────────────────────────────────────────────────────
sec "§1 静态检查"
# ───────────────────────────────────────────────────────────────────
for f in fpk/cmd/install_callback fpk/cmd/upgrade_callback fpk/cmd/main scripts/build.sh; do
  if bash -n "$ROOT/$f" 2>"$TMP/bashn.err"; then ok "bash -n $f"; else bad "bash -n $f: $(cat "$TMP/bashn.err")"; fi
done

if python3 -c "import ast, sys; ast.parse(open(sys.argv[1], encoding='utf-8').read(), sys.argv[1])" "$GUARD" 2>"$TMP/pyc.err"; then ok "语法解析 fpk/bin/hermes_runtime_guard.py"; else bad "守卫脚本语法错误: $(cat "$TMP/pyc.err")"; fi

if command -v node >/dev/null 2>&1; then
  cp app/server/monitor.js "$TMP/monitor.mjs"
  if node --check "$TMP/monitor.mjs" 2>"$TMP/node.err"; then ok "node --check app/server/monitor.js"; else bad "node --check monitor.js: $(cat "$TMP/node.err")"; fi
else
  skip "node 不可用，跳过 monitor.js 语法检查"
fi

if python3 -c "
import sys, yaml
yaml.safe_load(open('.github/workflows/sync-upstream.yml', encoding='utf-8'))
" 2>"$TMP/yaml.err"; then ok "workflow YAML 可解析（.github/workflows/sync-upstream.yml）"; else bad "workflow YAML: $(cat "$TMP/yaml.err")"; fi

# ───────────────────────────────────────────────────────────────────
sec "§2 问题2 复现 + 修复（gateway/config.py 平台兼容）"
# ───────────────────────────────────────────────────────────────────
# 未打补丁的 config.py = 把 patches/0002 反向应用到一个副本（不依赖 git 历史）
mkdir -p "$TMP/pre/app/hermes-src/gateway"
cp "$SRC/gateway/config.py" "$TMP/pre/app/hermes-src/gateway/config.py"
if ( cd "$TMP/pre" && patch -R -p1 --quiet < "$ROOT/patches/0002-gateway-config-platform-compat.patch" ); then
  ok "patches/0002 可反向应用（补丁已处于应用状态）"
else
  bad "patches/0002 反向应用失败（补丁与源码不匹配）"
fi

cat > "$TMP/plat_probe.py" <<'PY'
"""只加载真实的 gateway/config.py：把它的重量级依赖换成桩，只测 Platform 枚举语义。"""
import importlib.util
import json
import os
import re
import sys
import types
from pathlib import Path

CONFIG = Path(sys.argv[1]).resolve()
MODE = sys.argv[2]              # expect-broken | expect-fixed
SRC = Path(sys.argv[3]).resolve()


def stub(name, **attrs):
    mod = types.ModuleType(name)
    for key, val in attrs.items():
        setattr(mod, key, val)
    sys.modules[name] = mod
    return mod


def _fast_safe_load(stream):
    text = stream if isinstance(stream, str) else str(stream)
    match = re.search(r"^name:\s*(\S+)", text, re.M)
    return {"name": match.group(1).strip("\"'")} if match else {}


def _truthy(value, default=False):
    if value is None:
        return default
    if isinstance(value, str):
        return value.strip().lower() in ("1", "true", "yes", "on")
    return bool(value)


pkg = stub("hermes_cli"); pkg.__path__ = [str(SRC / "hermes_cli")]
stub("hermes_cli.config", get_hermes_home=lambda: Path(os.environ.get("HERMES_HOME", "/tmp/hermes-home")))
stub("hermes_cli.plugins", get_bundled_plugins_dir=lambda: SRC / "plugins")
pkg = stub("agent"); pkg.__path__ = [str(SRC / "agent")]
stub("agent.secret_scope", current_secret_scope=lambda: None, get_secret=lambda name, default=None: default)
pkg = stub("gateway"); pkg.__path__ = [str(SRC / "gateway")]
stub("gateway.shutdown_watchdog", DEFAULT_LOOP_WATCHDOG_INTERVAL_S=30.0,
     DEFAULT_LOOP_WATCHDOG_TIMEOUT_S=10.0, DEFAULT_LOOP_WATCHDOG_MAX_STRIKES=3)
stub("utils", fast_safe_load=_fast_safe_load, is_truthy_value=_truthy)

spec = importlib.util.spec_from_file_location("gateway.config", CONFIG)
cfg = importlib.util.module_from_spec(spec)
sys.modules["gateway.config"] = cfg
spec.loader.exec_module(cfg)

Platform = cfg.Platform
result = {"mode": MODE}

try:
    result["weixin"] = Platform.WEIXIN.value
except AttributeError as exc:
    result["weixin_error"] = "%s: %s" % (type(exc).__name__, exc)

if MODE == "expect-broken":
    print(json.dumps(result, ensure_ascii=False))
    sys.exit(0 if "weixin_error" in result else 1)

# expect-fixed：静态属性、内置集合、迭代范围、动态伪成员属性四件事一起验
result["static"] = {name: getattr(getattr(Platform, name, None), "value", "MISSING")
                    for name in ("WEIXIN", "DINGTALK", "FEISHU", "QQBOT", "WECOM",
                                 "WECOM_CALLBACK", "GOOGLE_CHAT", "HOMEASSISTANT", "YUANBAO")}
result["builtin_count"] = len(cfg._BUILTIN_PLATFORM_VALUES)
result["iteration_count"] = sum(1 for _ in Platform)
result["roundtrip_same_object"] = Platform("weixin") is Platform.WEIXIN
# 动态创建（非预创建列表）的插件平台也必须拿到类属性：模拟注册表/插件首次 Platform(name)
dynamic_ok = True
try:
    irc = Platform("irc")
    result["dynamic_irc"] = getattr(Platform, "IRC", None) is irc
    dynamic_ok = result["dynamic_irc"]
except Exception as exc:                       # noqa: BLE001
    result["dynamic_irc_error"] = "%s: %s" % (type(exc).__name__, exc)
    dynamic_ok = False

print(json.dumps(result, ensure_ascii=False))
good = (
    all(v != "MISSING" for v in result["static"].values())
    and result["builtin_count"] == 16
    and result["iteration_count"] == 16
    and result["roundtrip_same_object"]
    and dynamic_ok
)
sys.exit(0 if good else 1)
PY

PLAT_PROBE="$TMP/plat_probe.py"
render() { # render <json 文件> → 单行摘要
  python3 - "$1" <<'PY'
import json
import sys

data = json.load(open(sys.argv[1]))
if "weixin_error" in data:
    print(data["weixin_error"])
else:
    print("静态属性 %s | 内置=%d 迭代=%d 往返同对象=%s 动态 irc 类属性=%s" % (
        ", ".join("%s=%s" % pair for pair in data["static"].items()),
        data["builtin_count"], data["iteration_count"],
        data["roundtrip_same_object"], data.get("dynamic_irc")))
PY
}

if python3 "$PLAT_PROBE" "$TMP/pre/app/hermes-src/gateway/config.py" expect-broken "$SRC" >"$TMP/broken.json" 2>"$TMP/broken.err"; then
  ok "复现问题2（未打补丁）：Platform.WEIXIN → $(render "$TMP/broken.json")"
else
  bad "未能复现问题2（预期 AttributeError）: $(cat "$TMP/broken.json" "$TMP/broken.err" | tail -3)"
fi

if python3 "$PLAT_PROBE" "$SRC/gateway/config.py" expect-fixed "$SRC" >"$TMP/fixed.json" 2>"$TMP/fixed.err"; then
  ok "修复后（已打补丁）：$(render "$TMP/fixed.json")"
else
  bad "修复后 Platform 行为不符预期: $(cat "$TMP/fixed.json" "$TMP/fixed.err" | tail -5)"
fi

# ───────────────────────────────────────────────────────────────────
sec "§3 问题1 复现 + 修复（editable 元数据缺 57 个顶层模块）"
# ───────────────────────────────────────────────────────────────────
VENV="$TMP/venv"
if python3 -m venv --without-pip "$VENV" >/dev/null 2>&1; then
  ok "造测试 venv：$(basename "$VENV")（python $(("$VENV/bin/python3" -V 2>&1) | sed 's/^Python //')）"
else
  bad "python3 -m venv 失败，跳过问题1 复现"
fi

SP="$(ls -d "$VENV"/lib/python3*/site-packages 2>/dev/null | head -1)"
if [ -n "${SP:-}" ]; then
  # 忠实复刻 1.0.0.04 现场的「旧版 editable 安装」：MAPPING 是 0.23 时代那棵源码树的
  # 快照 —— 缺的正是 evidence/editable-mapping-missing.txt 里的 57 个 1.0 新模块，
  # 于是 MAPPING=64 / 顶层=121 / 未映射=57，和现场数字一致。
  python3 - "$SRC" "$SP" >"$TMP/fake_editable.log" 2>&1 <<'PY'
import os
import sys
from pathlib import Path

# 1.0.0.04 现场 venv-bundle 的 editable MAPPING 缺的 57 个顶层模块（证据文件原样照抄）
INCIDENT_MISSING = """
approval bots browser hermes_agent hermes_constants_scratch_detach hermes_constants_scratch_stuck
hermes_dir_acl hermes_scope hermes_state_api_content hermes_state_compaction_display
hermes_state_delegate_children hermes_state_detached_results hermes_state_keys hermes_state_legacy_refusal
hermes_state_local hermes_state_local_lineage hermes_state_local_migration hermes_state_loop_guard
hermes_state_media hermes_state_mutation_binding hermes_state_mutation_branch hermes_state_mutation_chat_pick
hermes_state_mutation_compress hermes_state_mutation_guards hermes_state_mutation_prepared
hermes_state_mutation_reset hermes_state_mutation_retirement hermes_state_mutation_transcript
hermes_state_mutations hermes_state_prompt_refresh hermes_state_prune_rewrite hermes_state_reconcile
hermes_state_runtime hermes_state_runtime_workers hermes_state_session_list hermes_state_sessions_model_config
hermes_state_stored_reads hermes_state_terminal hermes_state_todo hermes_state_worker_compression
hermes_state_worker_context hermes_state_worker_lifecycle hermes_state_write lineage_adoption persistence
persistence_assembly process_identity session_keys session_rescue session_retention session_rules speech
sqlite_support storage_errors storage_limits storage_user_copy terminal_backends
""".split()

src, sp = Path(sys.argv[1]), Path(sys.argv[2])
tops = set()
for entry in os.listdir(src):
    path = src / entry
    if entry.endswith(".py") and entry not in ("setup.py", "conftest.py"):
        tops.add(entry[:-3])
    elif (path / "__init__.py").is_file():
        tops.add(entry)
missing = sorted(set(INCIDENT_MISSING) & tops)
mapped = sorted(tops - set(INCIDENT_MISSING))

lines = ['"""Fake editable finder: 1.0.0.04 venv-bundle 的旧 MAPPING 快照（%d 项）。"""' % len(mapped),
         "import importlib.util", "import os", "import sys", "",
         "MAPPING: dict[str, str] = {"]
for name in mapped:
    target = src / name
    if target.is_dir():
        lines.append("    %r: %r," % (name, str(target)))
    else:
        lines.append("    %r: %r," % (name, str(target.with_suffix(""))))
lines.extend(["}", "NAMESPACES: dict[str, list] = {}", "",
              "class _Finder:", "    @classmethod",
              "    def find_spec(cls, fullname, path=None, target=None):",
              "        if fullname not in MAPPING:",
              "            return None",
              "        base = MAPPING[fullname]",
              "        if os.path.isdir(base):",
              "            return importlib.util.spec_from_file_location(",
              "                fullname, os.path.join(base, '__init__.py'),",
              "                submodule_search_locations=[base])",
              "        return importlib.util.spec_from_file_location(fullname, base + '.py')", "",
              "def install():",
              "    if not any(getattr(f, '__name__', '') == '_Finder' and f.__module__ == __name__",
              "               for f in sys.meta_path):",
              "        sys.meta_path.append(_Finder)", ""])
(sp / "__editable___hermes_agent_0_0_0_finder.py").write_text("\n".join(lines), encoding="utf-8")
(sp / "__editable__.hermes_agent-0.0.0.pth").write_text(
    "import __editable___hermes_agent_0_0_0_finder; __editable___hermes_agent_0_0_0_finder.install()\n",
    encoding="utf-8")
(sp / "incident_missing.txt").write_text("\n".join(missing) + "\n", encoding="utf-8")
print("fake editable install: MAPPING=%d 顶层=%d 未映射=%d" % (len(mapped), len(tops), len(missing)))
PY
  cat "$TMP/fake_editable.log" | sed 's/^/  · /'

  # 只验「模块能否被解析/导入」：测试 venv 里没有 hermes 的全部三方依赖，所以用
  # importlib.util.find_spec（不执行模块体）覆盖 57 个缺失模块，再真 import 纯标准库的两个。
  cat > "$TMP/import_probe.py" <<'PY'
import importlib.util
import sys

missing = [line.strip() for line in open(sys.argv[1]) if line.strip()]
bad = []
for name in missing:
    try:
        if importlib.util.find_spec(name) is None:
            bad.append(name)
    except Exception:                                  # noqa: BLE001
        bad.append(name)
print("resolvable %d/%d" % (len(missing) - len(bad), len(missing)))
if bad:
    print("unresolvable:", ", ".join(bad[:10]))
sys.exit(1 if bad else 0)
PY

  if ( cd "$TMP" && "$VENV/bin/python3" -c "import hermes_dir_acl" ) >/dev/null 2>"$TMP/import1.err"; then
    bad "未复现问题1：stale editable 安装竟然能 import hermes_dir_acl"
  else
    ok "复现问题1：stale editable 安装 → $(tail -1 "$TMP/import1.err" | sed 's/^ModuleNotFoundError: //')"
  fi

  if python3 "$GUARD" --src "$SRC" --venv "$VENV" --write-pth >"$TMP/guard1.log" 2>&1; then
    ok "运行时守卫：$(sed -n '1p' "$TMP/guard1.log")"
  else
    bad "运行时守卫退出码非 0: $(cat "$TMP/guard1.log")"
  fi

  if [ -f "$SP/00-hermes-src.pth" ] && [ "$(cat "$SP/00-hermes-src.pth")" = "$SRC" ]; then
    ok "00-hermes-src.pth 已写入且指向真实源码根"
  else
    bad "00-hermes-src.pth 缺失或内容不符: $(cat "$SP/00-hermes-src.pth" 2>/dev/null)"
  fi

  if ( cd "$TMP" && "$VENV/bin/python3" "$TMP/import_probe.py" "$SP/incident_missing.txt" ) >"$TMP/import2.log" 2>&1; then
    ok "修复后 57 个缺失模块全部可解析：$(sed -n '1p' "$TMP/import2.log")"
  else
    bad "修复后仍不可解析: $(tail -3 "$TMP/import2.log")"
  fi

  if ( cd "$TMP" && "$VENV/bin/python3" -c "
import hermes_dir_acl, process_identity
print(hermes_dir_acl.__file__)
" ) >"$TMP/import3.log" 2>&1; then
    ok "修复后真导入通过：hermes_dir_acl / process_identity（纯标准库模块）"
  else
    bad "修复后真导入失败: $(tail -3 "$TMP/import3.log")"
  fi

  # 幂等：再跑一次不应重写（内容一致）
  if python3 "$GUARD" --src "$SRC" --venv "$VENV" --write-pth --json 2>/dev/null \
       | python3 -c "import json,sys; d=json.load(sys.stdin); sys.exit(0 if d['status']=='ok' and not d['pth_written'] else 1)"; then
    ok "守卫幂等：二次运行不重写 .pth 且判定 ok"
  else
    bad "守卫不幂等或判定异常"
  fi

  # 源码根换了（升级/迁移盘位）必须重写 .pth，否则 .pth 指向旧路径
  ALT="$TMP/alt-src"
  cp -r "$SRC" "$ALT" 2>/dev/null || true
  if [ -d "$ALT" ] && python3 "$GUARD" --src "$ALT" --venv "$VENV" --write-pth --json 2>/dev/null \
       | python3 -c "import json,sys; d=json.load(sys.stdin); sys.exit(0 if d['pth_written'] else 1)" \
     && [ "$(cat "$SP/00-hermes-src.pth")" = "$ALT" ]; then
    ok "源码根变化时 .pth 自动重写（升级/迁移盘位场景）"
  else
    bad "源码根变化时未重写 .pth"
  fi
else
  skip "未找到 site-packages，跳过问题1"
fi

# ───────────────────────────────────────────────────────────────────
sec "§4 venv-bundle 自检（build.sh / CI 的 --bundle 模式）"
# ───────────────────────────────────────────────────────────────────
STALE_BUNDLE="$TMP/venv-bundle-stale.tar.gz"
FIXED_BUNDLE="$TMP/venv-bundle-fixed.tar.gz"
mkdir -p "$TMP/bundle/venv/lib/python3.11/site-packages"
cp "$TMP"/venv/lib/python3*/site-packages/__editable___hermes_agent_0_0_0_finder.py \
   "$TMP/bundle/venv/lib/python3.11/site-packages/" 2>/dev/null || true
tar czf "$STALE_BUNDLE" -C "$TMP/bundle" . 2>/dev/null
printf '%s\n' "$SRC" > "$TMP/bundle/venv/lib/python3.11/site-packages/00-hermes-src.pth"
tar czf "$FIXED_BUNDLE" -C "$TMP/bundle" . 2>/dev/null

if python3 "$GUARD" --bundle "$STALE_BUNDLE" --src "$SRC" >"$TMP/b1.log" 2>&1; then
  bad "旧 bundle（无 .pth）应判 stale，实际退出码 0: $(cat "$TMP/b1.log")"
else
  ok "旧 bundle 判 stale：$(sed -n '1p' "$TMP/b1.log")"
fi

if python3 "$GUARD" --bundle "$FIXED_BUNDLE" --src "$SRC" >"$TMP/b2.log" 2>&1; then
  ok "带 .pth 的 bundle 判 fallback：$(sed -n '1p' "$TMP/b2.log")"
else
  bad "带 .pth 的 bundle 应通过: $(cat "$TMP/b2.log")"
fi

# ───────────────────────────────────────────────────────────────────
sec "§5 回调函数实跑（set -e 环境下不炸、.pth 落地）"
# ───────────────────────────────────────────────────────────────────
# 把 install_callback / upgrade_callback 里的 ensure_src_on_path 原样抽出来跑：
# 两个脚本都是 set -e + ERR trap，函数里任何一行返回非 0 都会打断安装/升级。
for CB in fpk/cmd/install_callback fpk/cmd/upgrade_callback; do
  FN="$TMP/$(basename "$CB").fn.sh"
  awk '/^ensure_src_on_path\(\) \{/{f=1} f{print} f&&/^\}$/{exit}' "$ROOT/$CB" > "$FN"
  if [ ! -s "$FN" ]; then bad "未能从 $CB 抽出守卫函数"; continue; fi

  # 造一套最小的部署目录：APP_DIR/bin(守卫脚本) + DATA_DIR/venv(bin/python3 + site-packages)
  CASE="$TMP/case-$(basename "$CB")"
  APP="$CASE/app"; DATA="$CASE/data"
  mkdir -p "$APP/bin" "$DATA/venv/bin" "$DATA/venv/lib/python3.11/site-packages"
  cp "$GUARD" "$APP/bin/hermes_runtime_guard.py"
  ln -sf "$(command -v python3)" "$DATA/venv/bin/python3"
  [ -d "$APP/hermes-src" ] || ln -sfn "$SRC" "$APP/hermes-src"
  SP_CASE="$DATA/venv/lib/python3.11/site-packages"

  if APP_DIR="$APP" DATA_DIR="$DATA" VENV_DIR="$DATA/venv" HERMES_SRC="$APP/hermes-src" \
     bash -c "set -euo pipefail
log_msg() { :; }
$(cat "$FN")
ensure_src_on_path" >"$TMP/cb.log" 2>&1; then
    if [ "$(cat "$SP_CASE/00-hermes-src.pth" 2>/dev/null)" = "$APP/hermes-src" ]; then
      ok "$CB 的 ensure_src_on_path 在 set -e 下成功并写入 .pth"
    else
      bad "$CB 跑通但 .pth 内容不符: $(cat "$SP_CASE/00-hermes-src.pth" 2>/dev/null)"
    fi
  else
    bad "$CB 的 ensure_src_on_path 在 set -e 下失败: $(tail -3 "$TMP/cb.log")"
  fi

  # 守卫脚本缺失（旧包）时的降级路径也必须写 .pth 且不打断脚本
  rm -f "$APP/bin/hermes_runtime_guard.py" "$SP_CASE/00-hermes-src.pth"
  if APP_DIR="$APP" DATA_DIR="$DATA" VENV_DIR="$DATA/venv" HERMES_SRC="$APP/hermes-src" \
     bash -c "set -euo pipefail
log_msg() { :; }
$(cat "$FN")
ensure_src_on_path" >"$TMP/cb2.log" 2>&1 && [ -s "$SP_CASE/00-hermes-src.pth" ]; then
    ok "$CB 降级路径（无守卫脚本）仍写 .pth"
  else
    bad "$CB 降级路径未写 .pth: $(tail -3 "$TMP/cb2.log")"
  fi
done

# monitor.js 的 ensureHermesSrcOnPath：抽出函数体、喂假目录跑一遍（幂等 + 多 python3.X 目录）
if command -v node >/dev/null 2>&1; then
  MCASE="$TMP/case-monitor"
  mkdir -p "$MCASE/app/hermes-src" "$MCASE/data/venv/lib/python3.14/site-packages" \
           "$MCASE/data/venv/lib/python3.11/site-packages"
  awk '/^function ensureHermesSrcOnPath\(\) \{/{f=1} f{print} f&&/^\}$/{exit}' \
    "$ROOT/app/server/monitor.js" > "$MCASE/fn.js"
  cat > "$MCASE/test.mjs" <<'JS'
import { readFileSync, writeFileSync, existsSync, readdirSync } from "fs";
const [appDir, dataDir, fnFile] = process.argv.slice(2);
const log = () => {};
const src = readFileSync(fnFile, "utf8");
const ensure = new Function("APP_DIR", "DATA_DIR", "log", "existsSync", "readdirSync",
  "writeFileSync", "readFileSync", src + "\nreturn ensureHermesSrcOnPath;")(
  appDir, dataDir, log, existsSync, readdirSync, writeFileSync, readFileSync);
const first = ensure();
const second = ensure();
process.exit(first === true && second === false ? 0 : 1);
JS
  if node "$MCASE/test.mjs" "$MCASE/app" "$MCASE/data" "$MCASE/fn.js" \
     && grep -qx "$MCASE/app/hermes-src" "$MCASE/data/venv/lib/python3.14/site-packages/00-hermes-src.pth"; then
    ok "monitor.js 的 ensureHermesSrcOnPath 写 .pth 且二次调用幂等（多 python3.X site-packages）"
  else
    bad "monitor.js 的 ensureHermesSrcOnPath 行为不符预期"
  fi
else
  skip "node 不可用，跳过 monitor 守卫函数实跑"
fi

# ───────────────────────────────────────────────────────────────────
sec "§6 接线检查（三条交付路径是否都接到守卫）"
# ───────────────────────────────────────────────────────────────────
wire() { # wire <描述> <文件> <模式>
  if grep -q -e "$3" "$ROOT/$2" 2>/dev/null; then ok "$1 → $2"; else bad "$1 未接到 $2（模式: $3）"; fi
}
wire "install_callback 部署后写 .pth" fpk/cmd/install_callback "00-hermes-src.pth"
wire "upgrade_callback 版本匹配前自愈（early-exit 之前）" fpk/cmd/upgrade_callback "ensure_src_on_path"
wire "monitor 拉起网关前自愈" app/server/monitor.js "ensureHermesSrcOnPath"
wire "build.sh 打包前自检 bundle" scripts/build.sh "--bundle fpk/venv-bundle.tar.gz"
wire "CI 包内校验带守卫脚本" .github/workflows/sync-upstream.yml "bin/hermes_runtime_guard.py"
wire "CI 冒烟不再用 PYTHONPATH 掩盖" .github/workflows/sync-upstream.yml "site.addsitedir"
wire "FPK 打包包含 bin/" scripts/build.sh "cmd config bin"

# upgrade_callback 的守卫必须在「版本匹配直接退出」之前
UPG_LINE_GUARD="$(grep -n '^ensure_src_on_path$' fpk/cmd/upgrade_callback | head -1 | cut -d: -f1)"
UPG_LINE_EXIT="$(grep -n 'matches target' fpk/cmd/upgrade_callback | head -1 | cut -d: -f1)"
if [ -n "$UPG_LINE_GUARD" ] && [ -n "$UPG_LINE_EXIT" ] && [ "$UPG_LINE_GUARD" -lt "$UPG_LINE_EXIT" ]; then
  ok "upgrade_callback 守卫在早退之前（L$UPG_LINE_GUARD < L$UPG_LINE_EXIT）"
else
  bad "upgrade_callback 守卫位置不对（guard=L${UPG_LINE_GUARD:-?} exit=L${UPG_LINE_EXIT:-?}）"
fi

# ───────────────────────────────────────────────────────────────────
printf '\n══════ 结果：通过 %d，失败 %d，跳过 %d ══════\n' "$PASS" "$FAIL" "$SKIP"
[ "$FAIL" -eq 0 ] || exit 1
