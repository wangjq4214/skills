# 🔮 Agent Skills

<div align="center">

> *面向 AI 编程与科研 Agent 的结构化操作指南 —— 一次只做好一个技能，让执行结果更可预测。*

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg?style=flat-square)](./LICENSE)

[English](./README.md) | **简体中文**

</div>

---

## 📦 简介

本仓库是一套面向 AI Agent 的结构化技能合集，涵盖 **Grimoire 软件工程工作流**、**Paper 英文学术论文套件（面向计算机系统顶会优化）** 以及 **Common 通用工具**。

与只按主题堆砌提示词的集合不同，这里的每个技能都遵循五条核心原则：

- **明确调用责任** — 每个技能明确声明为 `👤 用户调用`（设置 `disable-model-invocation: true`，必须显式触发）或 `🤖 自动调用`（由 Agent 按上下文选用，也可手动触发）。
- **清晰职责边界** — 每个技能明确写清“负责什么”与“不负责什么”，防止任务悄然膨胀。
- **可验证的完成状态** — 关键步骤以可核查的证据收尾，而不是“看起来差不多完成了”。
- **按风险弹性组合** — 所有技能均可单独使用；仅在任务复杂度和风险需要时才组合成完整工作流。
- **渐进式按需加载** — 核心流程精炼写在 `SKILL.md`，详细规范、模板和脚本放在 `references/`、`assets/`、`scripts/` 中按需读取。

---

## 🚀 快速开始

### 技能套件一览

| 套件 | 数量 | 定位 |
| --- | :---: | --- |
| 🔮 **Grimoire** | 24 | 端到端软件工程工作流：需求澄清、规格与拆分、规划、调试、实现、QA 与全仓重构 |
| 📄 **Paper** | 4 | 英文学术论文全流程（面向计算机系统顶会优化）：研究问题与实验设计、正文撰写与 LaTeX 核验、双栏顶会图表制作、PC 视角审稿与 Rebuttal |
| 🧰 **Common** | 3 | 日常独立工具：Conventional Commit 提交规范、Agent 会话复盘与技能锻造/审查 |

### 安装

**通过 [skills.sh](https://skills.sh) CLI 安装：**

```bash
# 交互式分组安装（选中 "Grimoire"、"Paper" 或 "Common" 按空格整组全选）
pnpx skills@latest add wangjq4214/skills

# 按套件批量安装
pnpx skills@latest add wangjq4214/skills --skill "grimoire-*"
pnpx skills@latest add wangjq4214/skills --skill "paper-*"
pnpx skills@latest add wangjq4214/skills --skill commit retro skill-forge
```

**通过 Claude Code 插件市场安装：**

仓库内置 [`.claude-plugin/marketplace.json`](./.claude-plugin/marketplace.json)，可通过 `wangjq4214/skills` 按需安装 `grimoire`、`paper`、`common` 三个插件。

> 💡 每个技能都可独立使用，无需为了小改动走完一整条流程。

### 常见使用方式

直接描述目标即可；需要特定工作流或产物时，显式点名对应技能：

```text
# 日常小改动 —— 无额外仪式感，直接实现并验证
修复登录按钮的重复提交问题并运行相关测试。

# 高风险需求 —— 先澄清与定规格，再编排实现与 QA
用 grimoire-refine 梳理账户迁移需求，并判断是否需要生成 spec。
针对迁移规格运行 grimoire-loop，按风险等级安排检查。

# 大型代码库改造 —— 先建图，再分批重构与验收
用 grimoire-map 梳理这个仓库，并持久化结果。
用 grimoire-refactor 在保持行为不变的前提下简化这个子系统。

# 学术论文 —— 从研究设计到顶会审稿
用 paper-research 收敛研究问题并设计有区分度的实验方案。
用 paper-review 以顶会 PC 视角评审我们的 Introduction。
```

---

## 🧭 工作流速览

### 自适应工程交付（`Grimoire`）

根据任务风险选择最小充分路径：

```text
仓库摸底       grimoire-onboard → map（入口/流向/命令）→ improve（只读暗坑识别）→ 可选 init / record

事前评估       grimoire-assess  → clarify → map（爆炸半径）→ improve + review（只读预审）→ go/no-go 建议

需求讨论       grimoire-refine  →  clarify（候选用语与架构决策随 handoff 传递）
  ├─ 简单任务        → 澄清结果交接 → 建议使用 grimoire-loop
  └─ 需契约／拆分    → 按需选择领域活 spec / 本地临时 slice → 建议使用 grimoire-loop

实现与验证     grimoire-loop
  ├─ 简单／可回滚    → implement → 定向验证 → 轻量漂移检查
  └─ 复杂／多步骤    → plan → implement → test → review + check → 评估 ↺ → 漂移检查 / 事后蒸馏

故障热修       grimoire-hotfix   → debug → map（局部影响面）→ 最小实现与回归测试 → review + check → 漂移检查

性能优化       grimoire-optimize → 基线与剖析（按需 debug）→ 单变量实现与复测（保留/回滚）→ review + check → 漂移检查

交付收口       grimoire-ship     → diff 内精简 → test → review + check → 漂移检查 → 变更摘要 / commit

健康审计       grimoire-tidy    → 定期审计过时 ADR、adr/INDEX.md 同步、CONTEXT 冗余与历史遗留文档
```

- [grimoire-help](./skills/grimoire-help/SKILL.md) 结合对话与只读工作区上下文，为用户推荐或路由最匹配的 Grimoire 编排器（或列出可用工作流），自身不执行任何业务工作。
- [grimoire-onboard](./skills/grimoire-onboard/SKILL.md) 面向陌生仓库或遗留模块建立源码实证导览（入口、数据流、验证命令、耦合暗坑与文档漂移），并按需沉淀 `.grimoire/` 基线。
- [grimoire-assess](./skills/grimoire-assess/SKILL.md) 在改代码前以只读方式评估高风险变更：串联爆炸半径、结构与兼容性/回滚风险，并给出可执行性结论。
- [grimoire-refine](./skills/grimoire-refine/SKILL.md) 协调需求讨论（`clarify`），默认将候选术语与决策带入 handoff 留待实现后蒸馏（仅在明确要求时当场 `record`），按需交接领域活 `spec` / 本地 `slice`。
- [grimoire-loop](./skills/grimoire-loop/SKILL.md) 可直接接收对话、规格、工单或已有计划，仅在排序、恢复、协作或用户要求时在本地 `.grimoire/plans/` 落盘计划，并在收尾执行轻量知识漂移检查。
- [grimoire-hotfix](./skills/grimoire-hotfix/SKILL.md) 编排紧急故障与回归修复：先取因果证据再改代码，只读排查局部爆炸半径，保持最小可回滚补丁并复测原触发症状。
- [grimoire-optimize](./skills/grimoire-optimize/SKILL.md) 编排实测指标驱动的性能优化：先建基线与热点剖析，单变量迭代并保留/回滚改动，守住次级指标与行为契约并完成联合 QA。
- [grimoire-ship](./skills/grimoire-ship/SKILL.md) 面向存量工作区或分支改动执行交付前收口：仅在 diff 范围内去冗精简、补齐与运行测试、联合 QA、漂移提醒并输出实证摘要。
- [grimoire-tidy](./skills/grimoire-tidy/SKILL.md) 用于定期审计已入 Git 的 `.grimoire/` 知识（失锚/过时 ADR、`adr/INDEX.md` 漂移、臃肿的 `CONTEXT.md` 及历史遗留文档），不碰默认忽略的本地临时 ticket/plan。
- 范围明确的单项任务可直接调用专业技能（`grimoire-debug`、`grimoire-implement`、`grimoire-test`、`grimoire-review`、`grimoire-check`），无需经过编排器。

### 大型代码库改造（`Grimoire`）

`grimoire-map`、`grimoire-improve`、`grimoire-simplify` 均可独立使用；需要端到端编排时选用 [grimoire-refactor](./skills/grimoire-refactor/SKILL.md)：

```text
map（源码证据与导航）→ improve / simplify（多切面发现）
  → 统一依赖排序计划 → 分批实施
  → 集成后 test / review / check → 复扫与验收
```

- 数据归属边界、持久化结构（`.grimoire/map/`、`.grimoire/refactor/<run-id>/`）以及只读/并行 worktree 规则详见 [coordination-contract.md](./skills/grimoire-map/references/coordination-contract.md)。
- 重构以降低理解与维护成本为目标，不设默认代码行数（LOC）缩减指标；仅在用户明确提出量化目标时才按约定执行。

### 英文学术论文全流程（`Paper`，系统方向优化）

```text
paper-research  →  paper-write  +  paper-figure  →  paper-review
（问题提炼、方法     （结构规划、     （Matplotlib/     （PC 视角审稿、
 与实验设计）         正文与 LaTeX）   TikZ 与表格）      修改与 Rebuttal）
```

- 内置顶会图表样式模板（[`osdi.mplstyle`](./skills/paper-figure/assets/osdi.mplstyle)、[`tikz-paper.tex`](./skills/paper-figure/assets/tikz-paper.tex)）以及英文手稿自动检查脚本（[`paper_check.py`](./skills/paper-write/scripts/paper_check.py)）。

---

## 🗂️ 技能目录

调用方式说明：
- `👤 用户调用` — 需用户显式触发（`disable-model-invocation: true`）。
- `🤖 自动调用` — Agent 可按任务相关性自动选用，也支持用户显式调用。

### 🔮 Grimoire

| 技能 | 调用方式 | 阶段 | 描述 |
| --- | :---: | --- | --- |
| 🧭 **[grimoire-help](./skills/grimoire-help/SKILL.md)** | `🤖 自动调用` | 路由 | 结合上下文推荐或路由匹配的 Grimoire 编排器（或列出可用工作流） |
| 📦 **[grimoire-init](./skills/grimoire-init/SKILL.md)** | `🤖 自动调用` | 初始化 | 按需初始化 `.grimoire/` 长期知识库（`CONTEXT`、`adr/`、`spec/`）与 Agent 注册 |
| 🧭 **[grimoire-onboard](./skills/grimoire-onboard/SKILL.md)** | `🤖 自动调用` | 初始化 | 陌生仓库或模块只读摸底：入口、流向、验证命令、暗坑扫描与可选基线沉淀 |
| 🧺 **[grimoire-tidy](./skills/grimoire-tidy/SKILL.md)** | `🤖 自动调用` | 维护 | 定期审计已入 Git 的过时 ADR、`adr/INDEX.md`、`CONTEXT` 与历史遗留文档 |
| 🗣️ **[grimoire-refine](./skills/grimoire-refine/SKILL.md)** | `🤖 自动调用` | 需求设计 | 协调澄清、候选知识交接、领域活规格、本地临时工单与执行交接 |
| 🧭 **[grimoire-assess](./skills/grimoire-assess/SKILL.md)** | `🤖 自动调用` | 需求设计 | 改前只读高风险变更评估：爆炸半径、结构与回滚风险预审及决策建议 |
| 🔍 **[grimoire-clarify](./skills/grimoire-clarify/SKILL.md)** | `🤖 自动调用` | 需求设计 | 只解决会阻塞行动的关键歧义 |
| 🧠 **[grimoire-record](./skills/grimoire-record/SKILL.md)** | `🤖 自动调用` | 需求设计 | 维护项目术语表、非显式约束、带代码锚点的 ADR 与 `adr/INDEX.md` |
| 📝 **[grimoire-spec](./skills/grimoire-spec/SKILL.md)** | `🤖 自动调用` | 需求设计 | 维护按能力/领域组织的活规格与可验证验收标准 |
| ✂️ **[grimoire-slice](./skills/grimoire-slice/SKILL.md)** | `🤖 自动调用` | 需求设计 | 将需求拆分为本地临时性的价值或使能工单 |
| 🗺️ **[grimoire-plan](./skills/grimoire-plan/SKILL.md)** | `🤖 自动调用` | 交付实现 | 按需生成可修订实现计划，支持单独或在 loop 内使用 |
| 🔄 **[grimoire-loop](./skills/grimoire-loop/SKILL.md)** | `🤖 自动调用` | 交付实现 | 编排实现、按风险缩放的 QA，以及交付后的知识漂移检查 |
| 🚑 **[grimoire-hotfix](./skills/grimoire-hotfix/SKILL.md)** | `🤖 自动调用` | 交付实现 | 编排紧急故障最小修复、影响面预检、回归测试与原症状复核 |
| ⚡ **[grimoire-optimize](./skills/grimoire-optimize/SKILL.md)** | `🤖 自动调用` | 交付实现 | 基于基线剖析与单变量保留/回滚迭代优化延迟、吞吐、内存与启动性能 |
| 🚢 **[grimoire-ship](./skills/grimoire-ship/SKILL.md)** | `🤖 自动调用` | 交付实现 | 面向存量改动执行 diff 级精简、测试与联合 QA，并生成实证交付摘要 |
| 🐛 **[grimoire-debug](./skills/grimoire-debug/SKILL.md)** | `🤖 自动调用` | 交付实现 | 自适应诊断深度，以复现和因果证据定位故障 |
| ⚙️ **[grimoire-implement](./skills/grimoire-implement/SKILL.md)** | `🤖 自动调用` | 交付实现 | 根据明确的计划、工单、规格或对话实现代码 |
| 🧪 **[grimoire-test](./skills/grimoire-test/SKILL.md)** | `🤖 自动调用` | 质量保障 | 选择合适结构与边界编写适量测试 |
| 📋 **[grimoire-review](./skills/grimoire-review/SKILL.md)** | `🤖 自动调用` | 质量保障 | 基于证据、严重度与置信度审查代码风险与缺陷 |
| ✅ **[grimoire-check](./skills/grimoire-check/SKILL.md)** | `🤖 自动调用` | 质量保障 | 对照原始意图、验收标准与产物核验实际行为 |
| 🧩 **[grimoire-refactor](./skills/grimoire-refactor/SKILL.md)** | `🤖 自动调用` | 架构重构 | 按依赖分批编排大规模重构，并在集成后统一验收 |
| 🧭 **[grimoire-map](./skills/grimoire-map/SKILL.md)** | `🤖 自动调用` | 架构重构 | 持久化证据支撑的代码库地图，并按源码变更增量刷新 |
| 🏗️ **[grimoire-improve](./skills/grimoire-improve/SKILL.md)** | `🤖 自动调用` | 架构重构 | 审查整体结构，实施已授权的职责边界与依赖改进 |
| 🧹 **[grimoire-simplify](./skills/grimoire-simplify/SKILL.md)** | `🤖 自动调用` | 架构重构 | 保持行为不变，从单函数到全仓简化代码 |

### 📄 Paper

| 技能 | 调用方式 | 描述 |
| --- | :---: | --- |
| 🔬 **[paper-research](./skills/paper-research/SKILL.md)** | `🤖 自动调用` | 提炼研究问题、设计方法与可证伪对比实验方案 |
| ✍️ **[paper-write](./skills/paper-write/SKILL.md)** | `🤖 自动调用` | 规划结构、撰写润色并核验英文学术论文与 LaTeX/BibTeX |
| 📊 **[paper-figure](./skills/paper-figure/SKILL.md)** | `🤖 自动调用` | 设计、套用顶会样式并核验论文图表、TikZ 框图、表格与算法块 |
| 🧑‍⚖️ **[paper-review](./skills/paper-review/SKILL.md)** | `🤖 自动调用` | 以顶会 PC 视角审稿并推动论文修改与 Rebuttal |

### 🧰 Common

| 技能 | 调用方式 | 描述 |
| --- | :---: | --- |
| ✍️ **[commit](./skills/commit/SKILL.md)** | `👤 用户调用` | 起草并执行经确认的 gitmoji + Conventional Commit 提交 |
| 🔎 **[retro](./skills/retro/SKILL.md)** | `👤 用户调用` | 调查 Agent 错误并对当前或历史会话做防复发复盘 |
| 🔨 **[skill-forge](./skills/skill-forge/SKILL.md)** | `👤 用户调用` | 创建、审查和精简 Agent 技能，持续提升指令信号密度 |

---

## 🛠️ 开发与测试

```bash
# 运行全部静态测试（元数据、本地链接、注册表同步、契约检查等）
pnpm test
```

- **注册表同步**：每次测试都会校验 [`skills.sh.json`](./skills.sh.json)、[`.claude-plugin/marketplace.json`](./.claude-plugin/marketplace.json)、`skills/` 目录与中英文 README 保持一致。
- **行为评估（Eval）**：静态测试不代表真实 Agent 端到端合规，实跑场景与证据边界见 [`tests/loop-acceptance.md`](./tests/loop-acceptance.md)、[`tests/refactoring-contract-acceptance.md`](./tests/refactoring-contract-acceptance.md) 和 [`tests/retro-acceptance.md`](./tests/retro-acceptance.md)。
- **版本管理**：使用 [Changesets](./.changeset/README.md) 管理变更与发版。

---

## 📜 许可证

Apache-2.0 © 2025 — 详见 [LICENSE](./LICENSE)。

<div align="center">

🌟 如果这些技能对你有帮助，欢迎给 **[本仓库点个 Star](https://github.com/wangjq4214/skills)**！

</div>
