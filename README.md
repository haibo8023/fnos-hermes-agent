# fnos-hermes-agent

飞牛 fnOS 上的 Hermes Agent 桌面端 Web 版（**独立仓库**，非 fork：上游受控同步 + FPK 打包 + 自动发布 → `haibo8023/fnos-hermes-agent`）。基于官方 [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) 集成，提供 fnOS 应用中心安装包（FPK）、桌面端 Web UI 汉化、飞牛管理技能（trim-cli）与 GitHub 增量更新。

## 版本号机制

版本号 = **官方代号 + 迭代号**（`1.0.2.<迭代>`）：

- 当前官方代号 `1.0.2` → 本项目 `1.0.2.04`
- 官方代号升级到 `1.0.3` → 本项目从 `1.0.3.1` 重新开始迭代

每次迭代版本号 +1（1.0.2.03 → 1.0.2.04 → ...），release tag 格式：`v1.0.2.04`

## 仓库结构

```
fnos-hermes-agent-web/
├── app/                    # 完整应用源码树（与部署端一致，自包含可运行）
│   ├── server/             # Node 后端（monitor.js / custom_routes.js / connectors.js 等）
│   ├── desktop-app/        # 桌面端 Web UI（官方 dist + web-shim 汉化层/移动端适配）
│   ├── ui/                 # 旧版控制台页面
│   ├── hermes-src/         # Hermes Agent 上游源码（vendored，含自定义配置）
│   └── config/             # fnOS 应用配置（bootstrap / privilege）
├── src/                    # 编译前的自定义修改源文件（供对照/重新构建）
│   ├── server/             # monitor.js 等 Node 后端
│   └── desktop-app-*.js    # 桌面端 Web UI 自定义（web-shim 汉化层/移动端适配）
├── scripts/                # 构建与发布脚本
│   ├── sync-upstream.js    # 检测官方 hermes-agent 新版本（上游同步）
│   ├── merge-upstream.js   # 上游受控合并 + 重放 patches/*.patch
│   ├── build.sh            # 编译打包（FPK + 增量 tar）
│   ├── build-venv-bundle.sh # 用当前 hermes-src 重打 venv-bundle（editable 全覆盖）
│   ├── publish.sh          # 发布到 GitHub Release
│   └── verify-fpk-fixes.sh # 离线验证（平台兼容 / editable 兜底 / 打包接线）
├── patches/                # 本地功能补丁（上游合并后自动重放，失配即构建失败）
├── fpk/                     # FPK 打包骨架（manifest/cmd/config/bin/ICON/wizard/技能）
│   └── bin/hermes_runtime_guard.py  # venv editable 覆盖自检 + 00-hermes-src.pth 兜底
├── VERSION                 # 当前版本号
└── .github/workflows/      # GitHub Actions 自动同步/编译/发布
```

`app/` 为完整可部署源码树（不含 venv 与运行时数据）；`src/` 为汉化/自定义修改的源文件集合，两者内容一致时以 `app/` 为准。

## 增量更新机制

每次 Release 上传三类资产：

1. **`fnos-hermes-agent_v0.24.4.36.fpk`** — 完整安装包（全新安装/跨大版本）
2. **`incremental-v0.24.4.35-to-v0.24.4.36.tar.gz`** — 增量更新包（相对上一迭代变更的文件，tar 解压）
3. **`hot-patch.json`** — 更新元数据（base_version / version / 文件清单 / checksum）

monitor 的 `/api/app/hot-patch` 检测到 `hot-patch.json` 时，下载增量 tar 解压到应用目录，更新版本号后自重启，无需全量重装。

## venv-bundle 的可导入性（1.0.0.04 事故备忘）

`venv-bundle.tar.gz` 里的 editable 元数据（`site-packages/__editable__*finder.py` 的 `MAPPING`）
是**打包时那棵源码树**的快照；bump 版本只替换 `hermes-src`（安装/升级回调解压 bundle、热补丁只覆盖
`app/` 文件）不会重建它。1.0.0.04 就是因为 bundle 的 `MAPPING` 停在 64 项、而 1.0 源码有 121 个
顶层模块/包 → `gateway.platforms.base` 一 import 就 `ModuleNotFoundError: hermes_dir_acl`
（微信/钉钉/QQ/企微/元宝/飞书全部加载失败）。

现在的兜底链路（三处 + 打包自检）：

| 位置 | 做什么 |
|---|---|
| `fpk/cmd/install_callback` | 内置 venv 部署后写 `site-packages/00-hermes-src.pth`（源码根进 `sys.path`） |
| `fpk/cmd/upgrade_callback` | 同上，且放在「版本匹配直接退出」**之前**（旧逻辑会带着坏元数据早退） |
| `app/server/monitor.js` | 每次拉起网关/仪表盘前自愈 `.pth`（热补丁升级不跑安装回调） |
| `scripts/build-venv-bundle.sh` | **根治**：用当前 `app/hermes-src` 重打 bundle（自带 CPython 3.14 + `uv sync --frozen`），成品 `MAPPING` 覆盖全部顶层模块 |
| `scripts/build.sh` + CI | `hermes_runtime_guard.py --bundle` 自检 bundle 覆盖率；CI 冒烟不再用 `PYTHONPATH` 掩盖 |

bundle 已按 1.0 源码重打（`MAPPING` 121 / 顶层模块 121 / 未映射 0，`--bundle` 自检为绿）；
`.pth` 兜底继续保留 —— 热补丁升级只换 `hermes-src`，不重建 editable 元数据。
`patches/0002-gateway-config-platform-compat.patch` 另外解决 `Platform.WEIXIN/...` 静态属性
在 Python 3.12+ 拿不到伪成员的问题（插件在 `register` 之前就引用它们）。

## 本地构建

```bash
# 1. 同步上游
./scripts/sync-upstream.sh

# 2. 重打 venv-bundle（仅当 app/hermes-src 顶层模块/依赖有变化；国内加 --index 镜像）
./scripts/build-venv-bundle.sh

# 3. 编译打包
./scripts/build.sh

# 4. 发布（需 GITHUB_TOKEN）
./scripts/publish.sh
```

## 上游同步

自动检测官方 hermes-agent 新版本：

- 官方代号变化（如 0.24.4 → 0.24.5）→ 全新同步 + 迭代 V01
- 官方代号不变 → 仅本地增量（迭代 +1）

## 隐私声明

本仓库**不含**任何个人数据：无密码、token、内网 IP、NAS 路径或个人信息。打包前自动执行隐私扫描，确保零残留。部署时通过环境变量注入真实配置（如 `GITHUB_REPO`），源码内仅保留匿名占位值。
