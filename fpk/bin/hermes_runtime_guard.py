#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""hermes-agent venv 可导入性守卫（源码根兜底 + editable 元数据自检）。

背景（1.0.0.04 现场事故）
--------------------------
`venv-bundle.tar.gz` 里的 editable 安装元数据是**旧版源码**生成的：
`site-packages/__editable___hermes_agent_0_0_0_finder.py` 的 ``MAPPING`` 只有 64 项，
而包里 `hermes-src` 有 121 个顶层模块/包 → ``import gateway.platforms.weixin`` 直接
``ModuleNotFoundError: No module named 'hermes_dir_acl'``，所有消息平台（微信/钉钉/QQ/
企微/元宝/飞书…）加载失败。

editable finder 的 MAPPING 是**安装时**从源码树快照出来的静态映射，打包/热补丁只换
`hermes-src` 不会重建它；安装回调走内置 venv 时又整段跳过在线安装 → 元数据永远是旧的。

兜底机制（本脚本）
------------------
往 ``site-packages/00-hermes-src.pth`` 写一行**安装后的源码根**（`.pth` 会被 ``site``
逐行加进 ``sys.path``），于是任何顶层模块都可导入，不再依赖 editable finder 是否完整。
`setup.py`` 的 ``py_modules=_root_py_modules()`` 只对 wheel 生效（"Editable installs do
not read it"），所以 editable 部署必须在 ``.pth`` 里补源码根。

调用点
------
  * ``fpk/cmd/install_callback`` / ``upgrade_callback``：部署完 venv 后 ``--write-pth``
    （幂等；源码根变了会自动改写）。
  * ``scripts/build.sh``：``--bundle`` 只读自检，打包前把「editable 覆盖不全」暴露出来。
  * CI 冒烟：``--venv <解压后的 bundle>/venv`` + ``--src app/hermes-src``，再把
    ``site-packages`` 交给 ``site.addsitedir`` 导入真实模块（不再用 PYTHONPATH 掩盖问题）。

退出码：0 = 覆盖完整或兜底 .pth 生效；1 = 元数据不全且没有兜底；2 = 参数/环境错误。
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import re
import sys
import tarfile

PTH_NAME = "00-hermes-src.pth"
# setup.py 的 py_modules 只对 wheel 生效，conftest.py 是测试入口，二者不算可导入模块。
_SKIP_TOP_PY = {"setup.py", "conftest.py"}
_MAPPING_RE = re.compile(r"MAPPING\s*:\s*dict\[str,\s*str\]\s*=\s*\{(.*?)\}\s*\nNAMESPACES", re.S)
_ENTRY_RE = re.compile(r"""['"]([^'"]+)['"]\s*:""")


def top_level_modules(src_root: str) -> list:
    """源码根下的顶层可导入名：``*.py`` + 带 ``__init__.py`` 的目录。"""
    names = []
    try:
        entries = os.listdir(src_root)
    except OSError:
        return names
    for name in entries:
        path = os.path.join(src_root, name)
        if name.endswith(".py"):
            if name not in _SKIP_TOP_PY:
                names.append(name[:-3])
        elif os.path.isdir(path) and os.path.isfile(os.path.join(path, "__init__.py")):
            names.append(name)
    return sorted(set(names))


def editable_mapping(site_packages: str) -> set:
    """``__editable__*finder.py`` 里 MAPPING 的键（未安装 editable 时为空）。"""
    mapped = set()
    for finder in glob.glob(os.path.join(site_packages, "__editable__*finder.py")):
        try:
            with open(finder, "r", encoding="utf-8", errors="replace") as fh:
                text = fh.read()
        except OSError:
            continue
        match = _MAPPING_RE.search(text)
        if match:
            mapped.update(_ENTRY_RE.findall(match.group(1)))
    return mapped


def find_site_packages(venv_dir: str) -> str:
    """venv 的 site-packages（``lib/python3.X/site-packages``）。"""
    matches = sorted(glob.glob(os.path.join(venv_dir, "lib", "python3*", "site-packages")))
    return matches[-1] if matches else ""


def pth_path(site_packages: str) -> str:
    return os.path.join(site_packages, PTH_NAME)


def pth_is_effective(site_packages: str, src_root: str) -> bool:
    """`.pth` 是否已存在且包含当前源码根（源码根换了就必须重写）。"""
    path = pth_path(site_packages)
    if not os.path.isfile(path):
        return False
    try:
        with open(path, "r", encoding="utf-8", errors="replace") as fh:
            lines = [ln.strip() for ln in fh]
    except OSError:
        return False
    return src_root in lines


def write_pth(site_packages: str, src_root: str) -> bool:
    """写入/修复 ``00-hermes-src.pth``（幂等：内容一致时不落盘）。"""
    target = pth_path(site_packages)
    content = src_root + "\n"
    try:
        if os.path.isfile(target):
            with open(target, "r", encoding="utf-8", errors="replace") as fh:
                if fh.read() == content:
                    return False
        os.makedirs(site_packages, exist_ok=True)
        with open(target, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(content)
    except OSError as exc:
        # 只读/属主不符时不要中断安装流程：调用方会把结果打进日志。
        raise RuntimeError("写入 %s 失败: %s" % (target, exc))
    return True


def bundle_report(bundle_path: str, src_root: str) -> dict:
    """只读检查 venv-bundle.tar.gz 内的 editable 元数据是否覆盖 hermes-src 顶层模块。"""
    tops = top_level_modules(src_root)
    report = {
        "bundle": bundle_path,
        "site_packages": "",
        "mapping": 0,
        "tops": len(tops),
        "missing": [],
        "pth_in_bundle": False,
    }
    with tarfile.open(bundle_path, "r:gz") as tar:
        members = tar.getmembers()
        finder_names = [m.name for m in members
                        if "__editable__" in m.name and m.name.endswith("finder.py")]
        report["pth_in_bundle"] = any(m.name.endswith("/" + PTH_NAME) for m in members)
        mapped = set()
        for name in finder_names:
            member = tar.extractfile(name)
            if member is None:
                continue
            text = member.read().decode("utf-8", "replace")
            match = _MAPPING_RE.search(text)
            if match:
                mapped.update(_ENTRY_RE.findall(match.group(1)))
            report["site_packages"] = name.split("__editable__")[0]
    report["mapping"] = len(mapped)
    report["missing"] = sorted(set(tops) - mapped)
    return report


def main(argv: list = None) -> int:
    parser = argparse.ArgumentParser(
        description="校验 hermes-src 顶层模块是否可导入，并按需写入 00-hermes-src.pth 兜底",
    )
    parser.add_argument("--src", required=True, help="安装后的源码根（部署路径下的 hermes-src）")
    parser.add_argument("--venv", help="venv 目录（自动探测 lib/python3*/site-packages）")
    parser.add_argument("--site-packages", help="直接指定 site-packages（优先于 --venv）")
    parser.add_argument("--bundle", help="只读检查 venv-bundle.tar.gz（打包前自检用）")
    parser.add_argument("--write-pth", action="store_true", help="写入/修复 00-hermes-src.pth")
    parser.add_argument("--json", action="store_true", help="以 JSON 输出结果")
    parser.add_argument("--quiet", action="store_true", help="只输出错误/告警")
    args = parser.parse_args(argv)

    src_root = os.path.abspath(args.src)
    if not os.path.isdir(src_root):
        sys.stderr.write("[guard] 源码根不存在: %s\n" % src_root)
        return 2

    if args.bundle:
        if not os.path.isfile(args.bundle):
            sys.stderr.write("[guard] bundle 不存在: %s\n" % args.bundle)
            return 2
        report = bundle_report(args.bundle, src_root)
        if not report["missing"]:
            report["status"] = "ok"
        elif report["pth_in_bundle"]:
            # bundle 里已经带了 .pth（重打过 bundle，或打包侧注入）→ 兜底随包分发
            report["status"] = "fallback"
        else:
            report["status"] = "stale"
        if args.json:
            print(json.dumps(report, ensure_ascii=False))
        elif not args.quiet or report["status"] == "stale":
            _print_report(report)
        return 1 if report["status"] == "stale" else 0

    site_packages = args.site_packages or (find_site_packages(args.venv) if args.venv else "")
    if not site_packages:
        sys.stderr.write("[guard] 需要 --site-packages 或可用的 --venv\n")
        return 2

    tops = top_level_modules(src_root)
    mapped = editable_mapping(site_packages)
    missing = sorted(set(tops) - mapped)
    report = {
        "site_packages": site_packages,
        "mapping": len(mapped),
        "tops": len(tops),
        "missing": missing,
        "pth": pth_path(site_packages),
        "pth_written": False,
    }

    if args.write_pth:
        # 幂等：内容一致不落盘；元数据完整时也补一份 —— 热补丁升级只换 hermes-src，
        # 不会重建 editable 元数据，下一次换版仍需这行兜底。
        try:
            report["pth_written"] = write_pth(site_packages, src_root)
        except RuntimeError as exc:
            sys.stderr.write("[guard] %s\n" % exc)
            return 2

    fallback = pth_is_effective(site_packages, src_root)
    report["pth_effective"] = fallback
    report["status"] = "ok" if (not missing or fallback) else "broken"

    if args.json:
        print(json.dumps(report, ensure_ascii=False))
    elif not args.quiet or report["status"] != "ok":
        _print_report(report, pth_effective=fallback)
    return 0 if report["status"] == "ok" else 1


def _print_report(report: dict, pth_effective: bool = None) -> None:
    head = "[guard] editable MAPPING=%d | 顶层模块=%d | 未映射=%d" % (
        report["mapping"], report["tops"], len(report["missing"]))
    if pth_effective is None:
        extra = "bundle=%s" % report.get("bundle", "")
        if report.get("pth_in_bundle"):
            extra += " | bundle 内已带 .pth（兜底随包分发）"
        print("%s | %s" % (head, extra))
    else:
        print("%s | .pth=%s%s" % (head, "生效" if pth_effective else "缺失",
                                  "（本次已写入）" if report.get("pth_written") else ""))
    if report["missing"]:
        sample = ", ".join(report["missing"][:10])
        print("[guard] 未映射示例: %s%s" % (sample, " ..." if len(report["missing"]) > 10 else ""))


if __name__ == "__main__":
    sys.exit(main())
