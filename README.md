# ⚡ 智枢引擎 · Nexus Engine Code

<div align="center">

**下一代 AI 编程引擎 — 开源 · 本地优先 · 高效智能**

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?logo=typescript)](https://www.typescriptlang.org/)
![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=nodedotjs)
[![GitHub stars](https://img.shields.io/github/stars/siinaiiovalle-droid/engine-code?style=social)](https://github.com/siinaiiovalle-droid/engine-code)

**[官网](https://siinaiiovalle-droid.github.io/engine-code) · [文档](docs/) · [快速开始](#-快速开始) · [贡献指南](#-贡献指南)**

---

</div>

## 📋 目录

- [什么是智枢引擎](#-什么是智枢引擎)
- [核心特性](#-核心特性)
- [产品矩阵](#-产品矩阵)
- [架构总览](#-架构总览)
- [快速开始](#-快速开始)
- [技术栈](#-技术栈)
- [开发路线图](#-开发路线图)
- [贡献指南](#-贡献指南)
- [许可证](#-许可证)

---

## 🤔 什么是智枢引擎

**智枢引擎 (Nexus Engine Code)** 是一款对标 Claude Code + OpenAI Codex 的完整 AI 编程产品。

它的目标不是做一个"代码补全插件"或"AI 聊天窗口"，而是构建一个**完整的 AI 编程操作系统**——从 CLI 到桌面到 IDE，从代码编辑到 Git 工作流到项目管理，全方位覆盖开发者的编程需求。

> **核心理念**：本地优先 + 完全开源 + 免费基础 = AI 编程应有的样子

### 我们为什么做这件事

现有 AI 编程工具存在几个根本问题：
- **闭源锁定** — 你的代码和习惯被绑定在特定平台上
- **隐私风险** — 代码必须上传到云端处理
- **功能碎片** — 需要结合多个工具才能完成完整工作流

智枢引擎的答案：**在本地运行，开源透明，一个工具覆盖全流程**。

## ✨ 核心特性

| 特性 | 说明 |
|------|------|
| 🔒 **本地优先** | 所有计算在本地完成，代码永不离开你的机器 |
| 🧠 **多模型支持** | DeepSeek、GPT-4、Claude、MiniMax 等，智能路由 + 自动故障转移 |
| 🛡️ **安全沙箱** | 内置沙箱执行引擎，权限控制精确到每个工具调用 |
| 🔧 **260+ 工具** | 文件系统、Git、Shell、数据库、容器、网络、AI 等全方位工具链 |
| 🎯 **智能规划** | Plan → Execute → Observe → Verify → Recover 完整闭环 |
| 📦 **完全开源** | MIT 协议，社区驱动，不受商业限制 |
| 🚀 **高性能** | TypeScript + Node.js，~17,500 行代码，模块化架构 |

## 📦 产品矩阵

```
┌─────────────────────────────────────────────────────────┐
│                 智枢引擎 · 产品矩阵                       │
│                                                         │
│   💻 CLI          🖥️ Desktop        📝 VS Code         │
│   终端原生体验     Electron 7面板   8命令+3视图+聊天     │
│                                                         │
│                    🌐 Web 控制台                          │
│               浏览器访问 · 团队协作                       │
└─────────────────────────────────────────────────────────┘
```

## 🏗️ 架构总览

```
┌──────────────────────────────────┐
│          🎯 应用层               │
│  CLI │ Desktop │ VS Code │ Web   │
├──────────────────────────────────┤
│          ⚙️ 核心引擎             │
│  Agent │ Task │ Tools │ LLM     │
├──────────────────────────────────┤
│       🏗️ 基础设施层              │
│  Sandbox │ Safety │ Storage     │
│  Memory │ MCP │ Context │ Edit  │
│         │ Platform │            │
└──────────────────────────────────┘
```

**16 个核心包 + 4 个应用入口**：
- `packages/shared` — 共享类型和工具函数
- `packages/llm` — 多模型 LLM 客户端层
- `packages/tools` — 260+ 内置工具
- `packages/sandbox` — 安全的代码执行沙箱
- `packages/agent` — 高级 Agent Loop
- `packages/task` — 任务规划与执行
- `packages/edit` — 6 策略代码编辑引擎
- 等等...

## 🚀 快速开始

### 前置要求

- Node.js 20+
- npm / pnpm

### 安装

```bash
# 克隆仓库
git clone https://github.com/siinaiiovalle-droid/engine-code.git
cd engine-code

# 安装依赖
pnpm install

# 构建
pnpm build

# 启动 CLI
pnpm start
```

### 配置 LLM

```bash
# 设置 API Key（以 DeepSeek 为例）
export OPENAI_API_KEY="your-api-key"

# 启动智枢引擎
pnpm start
```

进入交互界面后，输入 `/help` 查看可用命令，或直接输入自然语言描述你的编程任务。

## 🛠️ 技术栈

| 领域 | 技术 |
|------|------|
| 语言 | TypeScript 5.0+ |
| 运行时 | Node.js 20+ |
| 桌面 | Electron |
| 包管理 | pnpm + Monorepo |
| 通信 | JSON-RPC / MCP |
| AI 协议 | OpenAI Compatible API |
| 沙箱 | 本地进程隔离 |
| 文档 | Markdown + 自动生成 |

## 🗺️ 开发路线图

### ✅ 已完成 — MVP（2026 Q2）
- [x] CLI + 基础工程骨架
- [x] 260+ 工具系统 + 安全沙箱
- [x] 任务系统 + 子代理规划
- [x] MCP Server/Client
- [x] 上下文索引 + 项目地图
- [x] 代码编辑引擎（6 策略）
- [x] Agent Loop 高级化
- [x] 会话历史 + 记忆 + Checkpoint
- [x] Git 工作流
- [x] 模型层（6 模型路由 + 故障转移）
- [x] IDE 集成底座
- [x] 平台化基础

### 🚧 进行中 — 完整正式版（2026 Q3）
- [ ] 文档体系完善
- [ ] 测试覆盖补齐
- [ ] Agent 端到端联调优化
- [ ] Windows 编码兼容

### 🔮 计划中 — 长期全形态版（2026 Q4+）
- [ ] Desktop 应用完善
- [ ] MCP 生态工具接入与市场
- [ ] JetBrains 插件
- [ ] 企业级审计面板
- [ ] 多模型切换 UI

## 👥 贡献指南

我们欢迎任何形式的贡献！

1. **Fork** 本仓库
2. 创建你的特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交你的修改 (`git commit -m 'feat: 添加某个特性'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建一个 Pull Request

### 开发规范

- 遵循项目已有的代码风格
- 新增工具需要有测试和文档
- Commit 信息请遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范

## 📄 许可证

本仓库采用 **MIT 许可证** — 详见 [LICENSE](LICENSE) 文件。

你可以自由使用、修改、分发，不受商业限制。

---

<div align="center">

**⚡ 智枢引擎 · 让 AI 编程真正属于你**

[GitHub](https://github.com/siinaiiovalle-droid/engine-code) · [官网](https://siinaiiovalle-droid.github.io/engine-code) · [文档](docs/) · [Issues](https://github.com/siinaiiovalle-droid/engine-code/issues)

</div>
