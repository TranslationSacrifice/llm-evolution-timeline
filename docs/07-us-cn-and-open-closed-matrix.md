# 第七章：全球竞争图谱：中美双雄与开源/闭源演进矩阵

> **核心主题**：中美大模型生态全景对比、顶级科技巨头与明星创企战略路径、开源（Open Weights）与闭源商业帝国（Proprietary API）博弈演进。

---

## 1. 中美大模型战略生态对比：算力鸿沟与工程突破

全球大模型的竞技场本质上呈现为**中美双极领跑、欧洲特色跟随（如 Mistral、Aleph Alpha）**的战略格局。然而，两国的演进驱动力、资源约束与产业形态呈现出鲜明的结构性差异：

```
                    中美大模型核心特征矩阵对比

        维度                      美国阵营 (US)                    中国阵营 (CN)
───────────────────────────────────────────────────────────────────────────────
 核心驱动力        第一性原理科学探索、算法先发优势、资本高冗余    系统工程极度优化、算法效率突破、应用场景纵深
 算力基础设施      10万+ 卡 H100/B200 超算集群 (Colossus 等)    算力供给受限环境，深挖单卡利用率与架构降耗 (MLA/FP8)
 商业变现路径      云算力绑定 (Azure/AWS/GCP)、企业 API、SaaS    国民级超级 App 原生重塑、极低成本 API、私有化部署
 开放权重示例      Meta (Llama/Muse Open)、Google (Gemma)、Ai2    阿里 Qwen、DeepSeek、Kimi、智谱
 商业服务示例      OpenAI、Anthropic、Google、Meta              百度、字节跳动、Kimi、智谱
                 （两行非互斥；同一机构可以同时经营两种形态）
```

---

## 1.5 十五家机构的路线判断（截至 2027-01-01）

**模型大小不再是一条充分的竞争坐标。真正需要衡量的是：在约束成本、权限和可靠性的前提下，谁能完成任务。** 模型公司提供智能；云平台争夺任务流和算力；超级应用争夺分发；可私有部署的玩家争夺控制权。开放权重、开放训练栈、API 可用性和实际部署控制权是四个不同维度。

下表是基于公开产品布局的项目判断，而非公司内部战略或投资建议。事实来源与下一步验证标准放在同一行；对应机构档案见 [`data/company-profiles.json`](../data/company-profiles.json)。

| 机构 | 一句话判断 | 已公开的依据与解释边界 | 下一步观察 |
| :--- | :--- | :--- | :--- |
| **OpenAI** | **从出售答案到出售完成任务的能力** | GPT-6.3 Astra 与工具链体现长程执行路线；微软新协议不再排他，并接入 Google Cloud。判断：护城河更接近任务可靠性、工具和分发，而非单项榜单。 [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) · [微软合作新阶段](https://openai.com/index/next-phase-of-microsoft-partnership/) · [Google Cloud](https://openai.com/index/openai-models-google-cloud/) | 看每个任务的完成成本、成功率及采用，而非最高分。 |
| **Anthropic** | **用可控自主性换取长期企业信任** | Claude Opus/Sonnet 5.6 公布领域安全限制与行为评估。判断：代码、知识工作与 MCP 的关键不是独占能力，而是可靠执行与可审计边界。 [Claude 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | 观察安全约束的有效性及其成本。 |
| **Google DeepMind** | **把模型优势变成整条技术链的优势** | Gemini 与 TPU 8 系列在长上下文、实时推理和不同部署档位上配合。判断：模型、硬件、云和产品接口构成系统竞争，而非一项技术必胜。 [TPU](https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/tpu-8i-max-and-8tx/) · [Gemini 后训练](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/) | 看端到端成本、能力与真实反馈是否持续改善。 |
| **Meta** | **闭源前沿服务与可部署权重并行，而非反复叛变** | Muse Spark Open（816B-A42B）于 2026-10-15 公布，使用自有许可；Glimmer 使用 Apache 2.0。判断：分层开放可以同时推动部署生态和 API 服务。 [Muse Spark Open](https://dev.meta.ai/resources/blog/build-with-muse-spark-open) · [Muse 文档](https://dev.meta.ai/docs/overview) | 看各档权重发布间隔和许可变化。 |
| **DeepSeek** | **把效率瓶颈当作架构问题，而非只压缩预算** | V3 以 MLA、MoE、FP8 联动降低训练与推理成本。R1-Zero 与 R1 训练路线不同。判断：开放权重和效率是系统工程竞争，不是简单成本神话。 [V3 报告](https://arxiv.org/abs/2412.19437) · [R1](https://github.com/deepseek-ai/DeepSeek-R1) | 观察端到端部署成本、硬件约束和独立复现。 |
| **阿里 Qwen** | **把不同部署预算变成同一模型生态** | Qwen4-35B-A3B 主参数 35B、激活约 3B，另含 20B n-gram 嵌入及 2B MTP；云端亦有 Max 旗舰。判断：档位与生态的可移植性比某个模型版本更持久。 [Qwen4](https://github.com/QwenLM/Qwen4) · [模型卡](https://huggingface.co/Qwen/Qwen4-35B-A3B) | 看迁移成本、量化部署资源与云服务采用。 |
| **字节跳动** | **把内容生产和生产级调用磨成模型** | Seed 2.0/2.1 面向分档调用、长程任务及多模态；创作工具形成另一条产品场景。判断：真实工作反馈的机会不等于用户数据直接用于训练。 [Seed 2.0](https://seed.bytedance.com/en/blog/seed-2-0-official-launch) · [Seed 2.1](https://seed.bytedance.com/en/blog/seed2-1-officially-released-advancing-ai-productivity) | 看单位创作任务和办公任务成本与留存。 |
| **月之暗面** | **让模型跨过长文本，做长任务** | K3.1 Pro 开放权重，K3.2 Flash 出现在前后任务分工；判断：长文本只是地基，持续计划、纠错、交付才是价值，容量不等于无损记忆。 [K3.1 Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) · [K3.2 Flash](https://www.kimi.com/en/blog/kimi-k3-2-flash) | 看长任务成功率而非只看上下文长度。 |
| **智谱** | **把代码从单一场景变成通用执行媒介** | GLM-5.4 复用共享权重层、正面探索计算深度；12 月开放定制许可权重。判断：泛 Coding 是行动表示与验证工具，循环能效仍需对照。 [GLM-5.4](https://huggingface.co/zai-org/GLM-5.4) · [发布记录](https://docs.bigmodel.cn/cn/update/new-releases) | 看同硬件质量—延迟—显存曲线。 |
| **MiniMax** | **持续重选注意力与效率的 Pareto 前沿** | M3 使用 MSA 优化百万上下文，M3.1 Flash 进一步稀疏化及量化感知训练，M4 延续索引与 KV 管理研究。判断：结构选择应随任务分布而变化。 [M3](https://www.minimax.io/blog/minimax-m3) · [M3.1](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash) · [M4](https://www.minimax.io/blog/m4) | 看实际长文任务质量—成本曲线。 |
| **Mistral AI** | **卖的不只是国别标签，而是部署控制权** | Large 4 的自托管权重、企业服务与 5 系列预览共同划出部署档位。判断：数据驻留与运行可控性可能形成垂直差异，不能从国籍推断合规。 [Large 4](https://mistral.ai/news/mistral-large-4/) · [权重](https://mistral.ai/news/mistral-large-4-oss/) · [Mistral 5](https://mistral.ai/news/mistral-5/) | 逐版本核对许可证、部署条件和真实采用。 |
| **xAI** | **算力建设的速度并非完成任务的速度** | Grok Build 的子智能体与 worktree，以及 12-31 的 Grok 5 受限 Beta 表明工具与循环推理并重。判断：算力供给和检索可加快产品迭代，但不能等同可靠性。 [Grok Build](https://x.ai/build) · [Grok 5 Beta](https://spacexsi.com/news/grok-5) | 看独立真实任务准确率、执行成本和安全。 |
| **Microsoft** | **工作入口和算力消耗，不必押注单一模型赢家** | Azure Maia 跨地域部署，多模型服务；MAI Thinking 1 自研 MoE 表明自主基座也在投资。判断：企业入口、多模型选择和芯片是组合杠杆。 [Maia 部署](https://blogs.microsoft.com/blog/2026/10/12/microsoft-to-expand-azure-maia-system-to-multi-gigawatt-deployments/) · [MAI](https://microsoft.ai/news/introducing-mai-thinking-1/) | 看终端采用、云资源使用与迁移质量。 |
| **AWS** | **模型只是云的一种工作负载，运行时与硬件同样是产品** | Ergo 开放权重、Bedrock 多模型以及 Greenlight 权限约束并行。判断：第三方模型和自研模型都可能扩展企业服务。 [AWS Agent 平台](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/) · [Ergo](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html) | 不要混用芯片实验吞吐与生产 API 吞吐。 |
| **Ai2** | **让研究过程而非只有最终权重可复核** | Olmo 3/Hybrid 的数据、代码和检查点；DR Tulu 2 与 Molmo 3 对研究流程和多模态各有开放材料。判断：可复现与对照实验是独立竞争轴。 [More than open](https://allenai.org/more-than-open) · [DR Tulu 2](https://allenai.org/blog/dr-tulu2) · [Molmo 3](https://allenai.org/blog/molmo3) | 按模型版本核验公开训练栈和评测复现。 |

> 这些观点会随着新证据修订。历史封存内容与后续观察按 [第十一章](11-time-capsule-and-verdicts.md) 记录，不回写未来结果到旧预测。

---

## 2. 美国主要大模型企业与模型家族谱系

### 2.1 OpenAI：生成式 AI 的开创者与前沿探索者

OpenAI 经历了从“非营利学术实验室”到“科技商业巨无霸”的转型，始终在算法原理突破与 Scaling Laws 上扮演拓荒者角色：

- **完整迭代谱系**：
  - `GPT-1 (2018.06)`：117M，确立预训练+微调范式（开源）。
  - `GPT-2 (2019.02)`：1.5B，提出零样本多任务泛化能力（分阶段开源）。
  - `GPT-3 (2020.05)`：175B，提出 In-Context Learning，正式转向闭源商业 API。
  - `InstructGPT / ChatGPT (2022.03/11)`：引入 RLHF 与 PPO，消费级交互全面引爆。
  - `GPT-3.5 Turbo (2023.03)`：低成本高吞吐后端，支持 Function Calling，开启大模型开发范式。
  - `GPT-4 (2023.03)`：多模态模型，官方报告未披露参数量及详细架构。
  - `GPT-4 Turbo (2023.11)`：128K 上下文、更新知识库截止点、价格直降 3 倍。
  - `GPT-4o (2024.05)`：原生端到端统一文本、音频、视觉，实时低延迟语音交互。
  - `GPT-4o mini (2024.07)`：极致性价比小模型，全面取代 GPT-3.5 Turbo。
  - `o1-preview / o1-mini (2024.09)`：首批公开预览版推理模型，公开验证 Test-Time Compute 慢思考。
  - `o1 / o3 系列 (2024.12 - 2025.04)`：o1 正式版（2024-12）与 o3-mini（2025-01）先行，完整版 o3 于 2025-04 上线。
  - `GPT-4.1 / mini (2025.04)`：百万 Token（1M context）长程编码工程专精版。
  - `o3-pro (2025.06)`：ChatGPT Pro 专属最高推理版本，解决高难度学术与科学攻关。
  - `GPT-5 (2025.08)`：用实时路由器统一快速模型与深度思考模型，不等同单套神经网络。
  - `gpt-oss (2025.08)`：通过 Ollama 等渠道开放的部分本地部署蒸馏权重 (20b/120b)。
  - `GPT-5.6 (2026.07)`：确立 Luna（轻量）、Terra（主力）、Sol（科研推理）三档家族。
  - `GPT-6 / 6.1 (2026.09 - 10)`：跨模态因果演化与自主智能体深度重构（GPT-6 于 2026-09 发布）。
- **商业模式**：ChatGPT 订阅、开发者 API 与企业工具；2026 年 4 月 27 日修订协议后，微软仍是主要云合作伙伴，IP 许可改为非排他，OpenAI 可经不同云提供商提供产品。[官方协议](https://openai.com/index/next-phase-of-microsoft-partnership/)

### 2.2 Google / DeepMind：Transformer、模型与硬件全栈

Google 是现代深度学习底座（Transformer, Attention, T5, BERT, TPU 芯片）的真正奠基者。2023 年将 Google Brain 与 DeepMind 强强合并为 Google DeepMind，构建了全栈自研的生态闭环：

- **完整迭代谱系**：
  - `BERT / T5 (2018-2019)`：开源自然语言理解与统一序列到序列标准。
  - `Chinchilla / PaLM (2022)`：修正尺度定律，推出 540B 密集型基座。
  - `LaMDA / Bard (2023.02)`：紧急应对 ChatGPT 的防御性对话服务，后历经事实性幻觉阵痛与架构换代。
  - `Gemini 1.0 (2023.12)`：Nano / Pro / Ultra 规格，重塑原生多模态底座。
  - `Gemini 1.5 Pro / Flash (2024.02/05)`：100万-200万 Token 超长上下文检索 SOTA，Flash 确立轻量低延迟标准。
  - `Gemma 系列 (2024 - 2026)`：从 Gemma 1/2 到 Gemma 4 家族（E2B/E4B/12B/26B），提供端侧极速开放权重。
  - `Gemini 2.0 (2024.12)`：Flash / Thinking 多模态 Agent 新旗舰。
  - `Gemini 3 Pro / Flash (2026)`：能效比与推理吞吐大幅升级。
  - `Gemini 4 系列 (2026 GA)`：推出 Hydrogen（超轻）、Carbon（主力）、Argon（重型科研）三态化算力矩阵。
  - `Gemini Omni (2026.05)`：任意模态输入生成视频的原生全模态模型；具体版本号以官方发布为准。
  - `Gemini Robotics ER 2 (2026.07)`：具身推理升级（实时视频理解、任务进度跟踪、多机器人协作）。
- **核心优势**：自研 TPU 与模型协同、Google Cloud 及产品接口；其供应链和数据来源仍需具体证据。

### 2.3 Meta：全球开源大模型领袖及其历史性路线分化

Meta 从 Llama 开放权重发展到 Muse 商业服务与分层开放权重并存；不能将开放许可视为永久或同等宽松：

- **完整迭代谱系**：
  - `LLaMA 1 (2023.02)`：7B-65B，学术开源引发全球量化与微调革命。
  - `LLaMA 2 (2023.07)`：7B-70B，放开商用许可，引入 GQA 降低显存占用。
  - `LLaMA 3 (2024.04)`：8B-70B，15T Token 巨量预训练与全新 Tokenizer。
  - `LLaMA 3.1 (2024.07)`：405B，首个匹敌闭源顶流的超大规模开源权重。
  - `LLaMA 3.2 (2024.09)`：轻量级多模态（1B/3B 端侧 + 11B/90B 视觉）。
  - `Llama 4 (Scout / Maverick, 2025 - 2026)`：维持开放权重，作为开源阵营中坚主力。
  - `Muse Spark (2026.04.08)`：第一款 Muse 前沿模型，发布时先进入 Meta AI 与私有 API 预览。
  - `Muse Spark Open (2026.10.15)`：816B-A42B 开放权重，采用自有 Muse Model License；并行的 Muse Glimmer 使用 Apache 2.0。[官方发布](https://dev.meta.ai/resources/blog/build-with-muse-spark-open)
- **战略演进**：从单纯的模型层商品化（Commoditization），演进至开源防御与核心前沿闭源变现双轨运行。

### 2.4 Anthropic：AI 安全、代码编程与企业级工作流

由前 OpenAI 核心研发成员（Dario Amodei 等）出走创立，获得亚马逊（AWS）与谷歌数十亿美元战略投资：

- **完整迭代谱系**：
  - `Claude 1.0 & 2 / 2.1 (2023)`：率先支持 100k-200k 上下文，主打 Constitutional AI。
  - `Claude 3 系列 (2024.03)`：Haiku / Sonnet / Opus 三级矩阵，Opus 挑落 GPT-4。
  - `Claude 3.5 Sonnet & Haiku (2024.06/10)`：在全球代码生成与学术基准登顶，成为开发者公认的最强编程大模型。
  - `Computer Use & MCP (2024.10)`：率先支持计算机界面直接操控，开源 Model Context Protocol 协议。
  - `Claude 3.7 Sonnet (2025.02)`：业内首推混合推理架构（Hybrid Reasoning / Extended Thinking），自由切换秒回与慢思考。
  - `Claude 4 系列 (2025.05)`：Opus/Sonnet 开启“全球最强编码模型”叙事新高度。
  - `Claude Opus 4.1 & Sonnet 4.5 (2025.08 - 11)`：深度优化子智能体任务协同。
  - `Claude 5 家族 (2026.06 - 09)`：推出 Fable 5 / Opus 5 / Fable 5.1 / Opus 5.5，全线标配 100 万上下文与自适应思考（Adaptive Thinking）。
  - `Claude Mythos 5.2 / Haiku 5.5 (2026 下半年)`：Mythos 专攻网络安全攻防与生命科学（蛋白质/药物设计）。
- **核心定位**：极度注重可靠性、可解释性与安全对齐，成为全球高端企业与金融/法律机构的首选闭源引擎。

### 2.5 微软 (Microsoft)：搜索入口革命、Copilot 生态与小模型 (SLM) 先驱

微软在整个大模型周期中采取了独特的“**外部资本同盟 + 内部平台集成 + 前沿小模型自研**”三位一体战略：

- **搜索与浏览器白刃战（New Bing 与 Prometheus 架构）**：2023 年 2 月突袭发布 New Bing，以内部尚未公开的 GPT-4 早期基座搭载 Prometheus 编排器，打通大模型与实时网页倒排索引的动态连接，确立全球商业级检索增强生成（Web-grounded RAG）先河。
- **全线重构 Copilot 生态**：依托 Windows 与 Office 办公套件（Word、Excel、PowerPoint、Teams），统一包装为 Copilot 助手，跑通大模型 C 端与 B 端软件订阅分发闭环。
- **小语言模型（SLM）先驱：Phi 系列**：提出“Textbooks Are All You Need”哲学，研发开源 **Phi-1、Phi-2、Phi-3、Phi-4 系列**，通过教材级合成数据（Synthetic Data）预训练，证明 1B-3B 级别的极小模型也能拥有媲美 10 倍以上大模型的逻辑推理能力。

### 2.6 xAI：算力基础设施、检索与终端工作流

由埃隆·马斯克（Elon Musk）于 2023 年 7 月创立，以激进的工程推进速度著称：

- **完整迭代谱系**：
  - `Grok-0 / Grok-1 (2023.11) & Grok-1.5 (2024.03)`：Grok-1 开源 314B 稀疏 MoE 权重（Apache 2.0）；Grok-1.5 将上下文扩展 16 倍至 128K，并衍生视觉模型 Grok-1.5V。
  - `Grok-2 & Grok-2 mini (2024.08)`：LMSYS 排行前列，集成 FLUX 实时图像生成。
  - `Grok 3 (2025.02)`：基于田纳西州孟菲斯建立的“Colossus（巨人）”超算集群（10 万张 H100/H200 GPU），直连 X 平台实时数据，推出 DeepSearch 与 Think 模式。
  - `Grok 4 / 4 Fast / 4.20 / 4.3 (2025.07 - 2026.04)`：工具调用与多智能体协同演进，4.20（2M）首推 Multi-Agent 模式，4.3（1M）引入从 `none` 到 `xhigh` 五档可调推理力度。
  - `Grok 4.5 / 4.6 (2026.07 - 08)`：终端 Agentic 自动化操作（CLI / OS 自动化执行）是其主打场景；推理档位（low / medium / high / xhigh）在多代产品中逐步形成。
- **战略定位**：追求对世界底层真实规律的无偏见探寻（Truth-seeking AI），通过 Colossus 建设训练基础设施，实际能力应以任务结果判断。

### 2.7 TypeSafe AI：System 1 纯决策模型与“智能 if 语句”开创者

2026 年人工智能领域最醒目的范式创新代表，由 TypeSafe AI 率先发起：

- **核心产品与范式突破**：
  - `Jev (2026.09.15)`：彻底跳出自回归自然语言生成的束缚，开创了 **System 1 纯决策模型（Decision Models）** 新品类。
  - **核心机制**：接收任意非结构化环境状态（文本、日志、多模态元数据），在 **70ms - 500ms** 内直接输出带有严格贝叶斯校准概率的离散决策（Typed Decisions / Enums）。
  - **历史定位**：充当现代自动化流水线与代码工程中的“智能 if 语句”，解决了用千亿参数大模型处理简单逻辑判断时成本高昂、延迟巨大且破坏格式的痛点，引爆随后的开源决策克隆潮（如 vLLM Semantic Router 的 Decision 3.0 系列；部分社区克隆型号尚无一手来源，见第九章 3.2 节）。

### 2.8 欧洲独立先锋 Mistral AI 与企业级标杆 Cohere

- **Mistral AI（法国）**：欧洲开源与主权 AI 领头羊。
  - `Mistral 7B (2023.09)`：小尺寸极高能效开源先锋。
  - `Mixtral 8x7B / 8x22B (2023-2024)`：将稀疏 MoE 架构推向全球开源社区。
  - `Mistral Large 1/2 (2024)`：123B 多语言商业闭源旗舰。
  - `Mistral Nemo (2024.07)`：与 NVIDIA 联合发布 12B、128K 上下文模型，采用 Tekken Tokenizer。
  - `Mistral Small 3 / 4 (2025-2026)`：端侧高效指令遵循与原生多模态推理。
  - `Mistral Large 3 / 4 (2025-2026)`：>1T MoE 欧洲主权大模型旗舰，支持 100 万长上下文。
  - `Devstral / Magistral / Voxtral 3 / Le Chonk (2025-2026)`：在代码生成、垂直推理、全双工语音智能体与网络安全全面布局。
- **Cohere（加拿大）**：专注于企业级 RAG、向量检索与多语言服务。
  - `Command R / R+ (2024.03)`：35B/104B，企业级 RAG 检索增强与工具调用行业黄金标准。
  - `Command A (2025.03)`：111B 文本模型，三层滑窗注意力间隔一层全局注意力；研究权重 CC-BY-NC-4.0 与 AUP，非稀疏 MoE。2026 年的 Command A+ 是独立 MoE 后继模型。[模型卡](https://huggingface.co/CohereLabs/c4ai-command-a-03-2025)
  - `Aya 23 / Aya Expanse (2024)`：覆盖 23+ 语言的大规模开源多语言模型，推动全球非英语语言平权。

### 2.9 云计算与全开源标杆：Amazon、Apple 与 Allen AI (AI2)

- **Amazon AWS**：
  - `Amazon Nova 矩阵 (2024 - 2025)`：推出 Nova Micro/Lite/Pro/Premier 以及全新的 `Amazon Nova 2` 与实时低时延语音大模型 `Nova 2.5 Sonic`；依托 AWS Bedrock 构建极度安全的企业级数据围栏，并发布 `Nova Act` 实现浏览器与 GUI 界面自主操作。
- **Apple (苹果公司)**：
  - `Apple Foundation Models (AFM 1~3)`：采用 3B 稠密与 20B 稀疏 MoE 混合架构，深度结合 Apple Silicon 神经引擎（NPU）与私有云计算（Private Cloud Compute），在保护隐私的前提下赋能全球数十亿终端。
- **Allen AI (AI2, 艾伦人工智能研究所)**：
  - `OLMo 系列 (OLMo 1/2/3 & Olmo Hybrid)`：全球唯一坚持全链路“真开源”的学术灯塔，预训练数据清洗管线（Dolma 3T）、训练代码、中间检查点 Checkpoints 与模型权重 100% 完全开放，为全球 AI 科学研究树立了无与伦比的透明度范式。

---

## 3. 中国主要大模型企业与机构谱系

### 3.1 深度求索 (DeepSeek)：算法效率与全球破局者

中国量化背景团队，凭借极致的第一性原理思考与顶级系统工程能力，打破“参数算力崇拜”：

- **完整迭代谱系**：
  - `DeepSeek-LLM 67B / Coder (2023.11)`：首创高质量中文代码与数学基座。
  - `DeepSeek-Math (2024.02)`：GRPO 早期探索，刷新开源数学推理 SOTA。
  - `DeepSeek-V2 / Lite (2024.05)`：提出 MLA 多头潜在注意力机制与 DeepSeekMoE，降显存 93%，引爆国内降价潮。
  - `DeepSeek-Coder-V2 (2024.06)`：首个支持 338 种编程语言的 236B 开源 MoE 编程模型。
  - `DeepSeek-V3 (2024.12)`：671B MoE，FP8 训练。技术报告根据 GPU 时与假设租价估算正式训练费用为 557.6 万美元，不包含全部研发费用。
  - `DeepSeek-R1 (2025.01)`：R1-Zero 无 SFT 起步的 RL 实验，R1 加入冷启动监督数据、多阶段训练；完整和蒸馏权重开放。
  - `DeepSeek-V4 系列 (2026)`：推出 **V4.1-Flash** 与 **V4 Pro**，全线坚持 **MIT 宽松许可证**，在超低成本 Agent 编码与长程自动化任务中持续领跑全球开源社区。

### 3.2 阿里巴巴 (通义千问 Qwen)：中国开源生态主力军

阿里巴巴依托阿里云全球算力网络，坚定推进“全尺寸全场景”开源生态：

- **完整迭代谱系**：
  - `Qwen-7B / 14B / 72B (2023.08 - 11)`：全面开源，迅速夺得各大排行榜前席。
  - `Qwen 1.5 & Qwen 2 (2024.02 - 06)`：覆盖 0.5B 到 72B，支持稠密与 MoE 架构。
  - `Qwen 2.5 系列 (2024.09)`：18T 语料重塑，在编程（Qwen2.5-Coder）、数学（Qwen2.5-Math）领域成为全球开源标杆。
  - `QwQ-32B & Qwen 2.5-Max (2024.11 - 2025.01)`：发力慢思考与千亿闭源超级旗舰。
  - `Qwen3 / Qwen3.6 / Qwen3.7-Max / Qwen3.8 系列 (2025 - 2026)`：**Qwen3.7-Max（2026.05）** 主打百万上下文长程千步工具调用并原生兼容 Anthropic API；**Qwen3.8-27B（2026.08）** 采用 **Apache 2.0 宽松协议**，原生多模态能力出众；配套 **Qwen3-Coder** 与 Thinking 慢思考分支。

### 3.3 字节跳动 (ByteDance / 豆包)：流量巨兽、极低成本与 Seed 全模态

字节跳动凭借抖音、剪映、飞书等超级应用生态，以极致吞吐降本与全模态技术构建核心壁垒：

- **完整迭代谱系**：
  - `云雀大模型 (2023.08)`：首批通过国内大模型备案的自研语言模型。
  - `豆包通用模型 (2024.05)`：火山引擎以“0.0008元/千Token”打响“厘时代”价格战，推动国内大模型全面走向平民化消费。
  - `豆包 1.5 Pro (2025.01)`：百万上下文全功能旗舰，支撑日均万亿 Token 流量分发。
  - `Seed 2.0 (2025)`：全新自研多模态统一基座，跨文本、视觉与具身指令。
  - `Seed-TTS (2024.06)`：接近真人的高质量零样本语音克隆与韵律自适应。
  - `Seedream & Seedance (2024-2025)`：高保真文生图（即梦 AI 核心引擎）与舞蹈/物理动作高一致性视频生成。

### 3.4 智谱 AI (Zhipu AI)：清华技术基底与全模态先锋

脱胎于清华大学 KEG 实验室，中国大模型技术底蕴最深厚的技术先锋之一：

- **完整迭代谱系**：
  - `GLM 论文 (2021.03) & GLM-130B (2022)`：自回归空白填充奠基论文与国内最早突破千亿参数的双向掩码预训练模型。
  - `ChatGLM-6B / 2 / 3 (2023.03 - 10)`：开启单张消费级显卡本地跑大模型的普及潮，并快速迭代出 32K/128K 长文本与 Function Calling 支持。
  - `GLM-4 / GLM-4V (2024.01)`：全面对标 GPT-4 级全功能智能体，涵盖长文本、视觉与工具调用。
  - `CogVideoX / GLM-4-Voice (2024.08 - 10)`：开源顶尖视频生成与端到端全双工实时语音。
  - `GLM-4.5 / 4.7 (2025.07 - 12)`：355B-A32B MoE 全线基于 **MIT 协议** 开源，GLM-4.7 引入 Preserved Thinking 并适配一线 Coding Agent。
  - `GLM-5 / 5.2 / 5.3 (2026)`：GLM-5.2（753B-A40B MoE）以 MIT 开源 IndexShare 百万上下文旗舰，GLM-5.3-Flash 主攻端侧极速运行。

### 3.5 月之暗面 (Moonshot AI)：超长上下文与极致产品感知

清华杨植麟团队创立，以长文本技术差异化破局：

- **完整迭代谱系**：
  - `Kimi Chat 200k (2023.10)`：中国长文本普及的引爆点。
  - `Kimi 200万字内测 (2024.03)`：引发行业“长文本大战”。
  - `Kimi k0-math / k1 / k1.5 (2024.11 - 2025.01)`：从纯数学慢思考（k0-math）、端到端视觉思考（k1）演进至完整多模态强化推理（k1.5）。
  - `Kimi-VL / K2 系列 (2025.04 - 2026.04)`：开源轻量视觉专家 Kimi-VL（MIT）、万亿参数 MoE Kimi K2（0711 / 0905 256K 扩展 / INT4 Thinking 推理体）、原生多模态智能体 K2.5 与长程工程版 K2.6（Modified MIT）。
  - `Kimi K3 (2026)`：总参数达到 **2.8 万亿（2.8T MoE）**，主攻长期代码工程、深度记忆与复杂多模态 Agent。

### 3.6 百度 (文心一言 ERNIE)：产业全栈与企业级落地

- **完整迭代谱系**：
  - `ERNIE 1.0 - 3.0 (2019 - 2021)`：知识增强特色预训练模型。
  - `文心一言 3.5 (2023.03)`：中国首个正式发布的商业级对话大模型。
  - `文心大模型 4.0 / 4.0 Turbo (2023 - 2025)`：闭源升级，全面重构百度全线搜索与应用业务。

### 3.7 腾讯 (Tencent 混元)：超大 MoE 架构与微信生态协同

- **完整迭代谱系**：
  - `Hunyuan 基础模型 (2023.09)`：全链路自研千亿大模型。
  - `Hunyuan DiT (2024.05)`：开源中英双语文生图 DiT 架构模型。
  - `Hunyuan-Large 389B MoE (2024.11)`：国内最大开源混合专家语言模型（激活 52B）。
  - `HY-World 2.0 (2025)`：开源 3D 物理一致性空间世界模型。

### 3.8 MiniMax (稀宇科技)：全模态 MoE 架构与长上下文折返探索

- **完整迭代谱系**：
  - `abab 1 / 5.5 / 6 / 6.5 (2022 - 2024)`：从初代自研文本模型与 INT4 量化商用探索（abab 5.5），演进为国内最早在基座预训练规模化落地 MoE 架构（abab 6 / 万亿参数 abab 6.5）的先锋团队。
  - `MiniMax-01 (2025.01) & MiniMax-M1 (2025.06)`：456B MoE（激活 45.9B），率先采用 Lightning Attention 线性注意力挑战 400 万 Token（4M Context），M1 更以 Apache 2.0 开源支持 1M 上下文慢思考推理。
  - `MiniMax M2 (2025.10) & M2.5 / M2.7 (2026.02 - 03)`：M2（230B-A10B，MIT 开源）在发现超复杂编码与长程 Agent 召回衰减后主动重返 **Full Attention 全注意力架构**；随后 M2.5（办公/代码智能体）与 M2.7（自演进训练 + Agent Teams）延续 229B-A10B 高效路由路线。
  - `海螺 AI (Hailuo / MiniMax Video-01/02, 2024 - 2025)`：凭借强保真与高物理动态生成，在全球文生视频领域异军突起。
  - `MiniMax M3 (2026.06) / M3.1 Flash (2026.10)`：M3 引入 MSA、百万上下文与原生视觉；M3.1 进一步稀疏化与量化感知训练；两者权重为 MiniMax Community License。

### 3.9 中国更多中坚力量、领军企业与学术基石

- **华为云 (Huawei Cloud / 昇腾)**：
  - `盘古大模型 1.0~5.0 / 5.5 (2021 - 2025)`：完全依托华为昇腾 AI 芯片与 MindSpore 昇思框架训练，发布 **718B MoE（256 专家）** 深度思考模型与工业具身世界模型，构筑中国 AI 全栈自主芯片与大模型生态堡垒。
- **美团 (Meituan)**：
  - `LongCat-2.0 (2026.07)`：开源 **1.6 万亿参数（1.6T MoE / 48B 激活）** 万亿基座，支持 100 万长上下文，全链路基于国产自主芯片端到端训练完成，坚持 **MIT 协议**。
- **蚂蚁集团 (Ant Group)**：
  - `百灵 / Ling-1T / Ring-1T (2026.02)`：开源万亿参数基座 `Ling-1T / 2.5-1T` 与万亿慢思考推理模型 `Ring-1T / 2.5-1T`，并推出统一语音全模态 `Ming-Flash-Omni`。
- **小米 (Xiaomi)**：
  - `小米 MiMo 家族 (MiMo-7B / V2.5 / V2.6 Pro/Flash)`：以极致能效比、端云协同架构与超低推理成本著称，原生深度赋能 HyperOS 人车家全生态。
- **百川智能 (Baichuan AI)**：前搜狗 CEO 王小川创立，`Baichuan-7B/13B` (开源先锋) $\to$ `Baichuan 2/3/4` (医疗/知识搜索垂直深耕)。
- **阶跃星辰 (StepFun)**：前微软副总裁姜大昕创立，`Step-1` (千亿语言) $\to$ `Step-1V` (多模态) $\to$ `Step-2` (万亿 MoE)。
- **商汤科技 (SenseTime)**：`日日新 SenseNova 1.0~5.5`，依托临港大装置万卡算力底座，原生多模态与端侧交互全面贯通。
- **科大讯飞 (iFLYTEK)**：`讯飞星火 (SparkDesk 1.0~4.0)`，认知智能国家重点实验室，央国企私有化部署标杆。
- **上海人工智能实验室 (Shanghai AI Lab)**：`书生·浦语 (InternLM)` 与 `书生·万象 (InternVL)` 开源学术标杆。

---

## 4. 开源 vs 闭源：生态博弈与演进周期律

在整部大模型发展史中，开源与闭源从未像今天这样深度互搏又高度共生：

```mermaid
graph TD
    Closed[商业 API 示例: OpenAI / Anthropic / Google / Meta<br/>前沿服务与产品交付]
    Open[开放权重示例: Meta / Alibaba / DeepSeek / Kimi / Google<br/>不同许可证与可部署性]
    
    Closed -->|前沿能力探索: 首发 o1/o3/4o| Gap[按任务和评测追踪能力差距]
    Gap -->|开放研究与复现: DeepSeek R1/V3| Open
    
    Open -->|蒸馏与本地部署| Local[边缘端/企业私有化安全落地]
    Open -->|倒逼闭源降价| PriceWar[推理价格竞争与部署成本变化]
```

### 4.1 开放权重与闭源能力差距：观察而非定律

1. **差距收敛须按任务、预算、硬件和测评版本比较**：2024–2026 年部分开放权重模型在部分基准上接近仅 API 模型，但不能把几个月的历史现象当成普适定律。应记录发布时间、评测协议、推理成本和许可，而非用单榜排名宣称全面追平。
2. **数据与能力反哺（Distillation Economy）**：
   - 开源社区利用顶级闭源 API 生成的高质量合成数据与思维链，通过**知识蒸馏（Knowledge Distillation）**快速提升中小开源模型的能力，使得模型小型化与本地化部署成本急剧下探。
3. **企业端采用的条件性分化**：
   - **闭源核心领地**：前沿多模态探索、极度复杂的智能体工作流、零运维要求的企业消费场景；
   - **开源核心领地**：涉及核心金融数据、医疗健康、国防军工、代码知识库等对**数据隐私、主权可控与本地私有部署**有硬性要求的企业核心场景。

---

## 5. 中美主要模型与企业全景速查对照矩阵

| 企业 / 机构 | 国家 | 代表模型系列 | 开放形态 | 训练芯片生态 | 核心定位与技术壁垒 |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **OpenAI** | 美 | GPT-1~4o, o1, o3, GPT-5/6, gpt-oss | 闭源 API (早期与蒸馏开源) | NVIDIA / Azure 超算 | 前沿尺度定律拓荒者，逻辑推理与强化学习领航 |
| **Google** | 美 | T5, PaLM, Bard, Gemini 1.5/2/3/4, Gemma | 闭源 API + 开放权重 | 自研 TPU v4/v5/v6 | Transformer 发明者，自研全栈硬件，原生多模态 |
| **Meta** | 美 | Llama 1~4, Muse Spark / Spark Open, Glimmer | 商业 API + 分层开放权重（不同许可） | NVIDIA GPU | 商业服务与部署生态并行 |
| **Anthropic**| 美 | Claude 1~3.7, Claude 4/5, Mythos | 闭源 API | AWS Trainium / NVIDIA | 宪政 AI，代码生成、混合推理与 MCP 标准制定者 |
| **xAI** | 美 | Grok-1 (开源), Grok-2/3/4, Grok 4.5/4.6 | 开源+闭源 | 10万卡 Colossus 集群 | 拥有单集群最大卡数，实时社交数据驱动，四档推理开关 |
| **Microsoft**| 美 | New Bing, Copilot, Phi-1~4 | 开源小模型 + 闭源服务 | Azure / 自研 Maia / NVIDIA | Prometheus 搜索编排，商业 RAG 标杆，高质量合成数据 SLM 先驱 |
| **TypeSafe AI**| 美 | Jev (System 1 纯决策模型) | 专有决策 API | 专用低延迟推理架构 | 70-500ms 纯类型化离散决策，打破自回归文本范式 |
| **Mistral AI**| 欧 | Mistral 7B, Mixtral 8x7B/8x22B, Mistral Large | 开源权重 + 商业闭源 | 欧洲主权云 / NVIDIA | 欧洲主权大模型领袖，MoE 架构与企业级 Agent 矩阵 |
| **Cohere** | 加 | Command R/R+, Command A, Aya 23 | 商业 API + 开源多语言 | 混合云 | 企业级高保真 RAG、工具调用与多语言平权先锋 |
| **DeepSeek** | 中 | DeepSeek-V1~V3, R1, V4/V4.1-Flash | 开放权重 (MIT) + 极低价 API | NVIDIA 集群 (工程极致) | MLA 与 FP8 效率研究、R1-Zero 无 SFT 起步的 RL、R1 多阶段训练 |
| **阿里巴巴** | 中 | 通义千问 Qwen 1~2.5, QwQ, Qwen3 | 开放权重 (Apache 2.0) + 云 API | 阿里云集群 + 倚天芯片 | 中国开源第一阵营，尺寸最全，Coder/Math/Agent 领跑 |
| **字节跳动** | 中 | 豆包通用模型, 豆包 1.5 Pro, Seed 2.0 | 闭源服务 + 火山引擎 API | 超大规模集群 | 超级 App 原生赋能，日均 Token 消费天花板，“厘时代”价格战先锋 |
| **智谱 AI** | 中 | ChatGLM 1~3, GLM-4, GLM-5.3-Flash | 开源 (MIT) + 闭源商业化 | 国产芯片适配 + NVIDIA | 清华 KEG 渊源，单卡低显存部署普及者，全模态布局 |
| **月之暗面 (Kimi)** | 中 | Kimi k1.5, K2, K3.1 Pro, K3.2 Flash | 应用/API + 开放权重 | 混合算力 | 超长文本与长程 Agent 任务 |
| **百度** | 中 | ERNIE 文心 1.0~4.0 Turbo | 闭源服务 + 云 API | 百度飞桨 + 昆仑芯/NVIDIA | 知识增强预训练，软硬一体协同，国内产业渗透广泛 |
| **腾讯** | 中 | 混元 Hunyuan-Large, HY-World 2.0 | 闭源服务 + 核心开源 | 腾讯云集群 | 389B MoE 开源巨模，深度集成微信与数字娱乐生态 |
| **MiniMax** | 中 | MiniMax-01 (4M), M2 (回归 Full Attn), M3 | 开源权重 + API | 混合算力 | 早期押注 MoE，4M 上下文 Lightning Attention 与架构折返代表 |
| **华为** | 中 | 盘古、openPangu-2.0 Flash / Pro | 企业云服务 + 开放权重（专用许可） | 昇腾 | 模型训推与计算平台协同 |
| **美团** | 中 | LongCat-1.0, LongCat-2.0 (1.6T MoE) | 开放权重 (MIT) | 全链路国产自主算力芯片 | 1.6 万亿 MoE 国产芯片训练里程碑，本地生活场景 Agent |
| **蚂蚁集团** | 中 | 百灵, Ling-1T/2.5-1T, Ring-1T 慢思考 | 开放权重 (Open Weights)| 分布式金融智算集群 | 万亿开源推理矩阵，全模态 Ming-Flash-Omni，金融级严谨推理 |
| **小米** | 中 | MiMo 家族 (MiMo-7B / V2.5 Pro 全模态) | 开放权重 + 端侧集成 | 混合算力 + 亿级终端 | 端云协同原生全模态架构，极低推理性价比，HyperOS 人车家生态 |
| **Amazon** | 美 | Nova 系列、Ergo | Bedrock API + 开放权重（Ergo） | Trainium / Inferentia | 多模型企业服务与运行时治理 |
| **Apple** | 美 | Apple Foundation Models (AFM 1~3) | 专有端侧部署 | Apple Silicon 神经引擎 | 端侧 3B 稠密+20B 稀疏 MoE 混合架构，私有云计算极致隐私保护 |
| **Allen AI** | 美 | OLMo 1/2/3, Olmo Hybrid (混合架构) | 100% 全链路全透明真开源 | 学术联盟超算 | 语料、清洗代码、检查点 Checkpoints 与权重全部开源的科研灯塔 |
| **百川智能** | 中 | Baichuan-7B/13B, Baichuan 2/3/4 | 开源权重 + 闭源医疗/企业 | 混合算力 | 王小川创立，医疗/知识搜索垂直领域深耕 |
| **阶跃星辰** | 中 | Step-1, Step-1V, Step-2 | 闭源服务 + 开发者 API | 混合算力 | 姜大昕创立，千亿多模态与万亿 MoE 理解先锋 |
| **商汤科技** | 中 | 日日新 SenseNova 1.0~5.5 | 商业服务 + 云 API | 商汤大装置 SenseCore | 视觉大厂底蕴，万卡集群软硬协同，全模态实时交互 |
| **科大讯飞** | 中 | 讯飞星火 SparkDesk 1.0~4.0 | 闭源服务 + 私有化一体机 | 国产自主算力底座 | 认知智能全国重点实验室，政务/教育央国企私有化部署标杆 |
| **上海 AI Lab**| 中 | 书生·浦语 (InternLM), 书生·万象 (InternVL) | 开放权重 (Open Source) | 国家级科研算力 | 顶级开源学术基准，覆盖语言、多模态全技术栈 |

---

> 📚 本章引用与一手来源见 [references.md](references.md)；数据字段规范见 [schema.md](../data/schema.md)。
