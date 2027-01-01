# 第九章：前沿裂变与范式重构 (2025 - 2026) —— 通用旗舰系统化、Meta 双轨部署、System 1 决策模型 Jev 与物理/具身生态

> **核心主题**：GPT-5/6 与 Claude 5/Mythos 旗舰演进、Meta Muse 前沿服务与开放权重并行、开源权重许可分化、System 1 决策模型（Jev 开创的“智能 if 语句”与生态克隆潮）、领域特化模型、具身智能与世界模型分流、编码 Agent Harness 层。

---

## 1. 前沿闭源通用大模型演进：旗舰大一统与代际洗牌 (2025 - 2026)

进入 2025 至 2026 年，顶级商业实验室逐渐告别了早期“一个聊天模型、一个推理模型、一个多模态模型”的碎片化组合，走向了**推理与对话统一入口、自适应多档位算力分配**的模型系统。

```mermaid
graph TD
    subgraph 2024-2025 分立体态
        Chat[通用对话模型<br/>GPT-4o / Claude 3.5] 
        Slow[独立慢思考推理<br/>o1 / o3 / R1]
    end
    
    subgraph 2025-2026 统一旗舰架构
        Unified[统一模型系统<br/>GPT-5 / Claude 5] --> Dynamic[自适应思考预算<br/>Adaptive Reasoning Budget]
        Unified --> Tiers[多档算力矩阵分化<br/>Luna / Terra / Sol / Mythos]
    end
    
    Chat --> Unified
    Slow --> Unified
```

### 1.1 OpenAI：从分立推理走向统一入口与阶梯家族

- **GPT-4.1 (2025.04)**：
  - 聚焦专业长程编码与百万 Token（1M context）上下文，作为 GPT-4 时代的终极工程优化版。
- **o3 / o4-mini (2025.04)**：
  - 推理模型独立演进分支，进一步降低思考延迟并提升数学、物理与安全攻防推理基准。
- **GPT-5 (2025.08) —— 统一产品入口**：
  - **核心范式转变**：官方发布说明为快速模型、深度推理模型及实时路由器组成的统一系统，而非已经合并成同一个底层网络。[发布说明](https://openai.com/index/introducing-gpt-5/)
  - 模型根据用户指令的隐式复杂度，全自动判定是否触发思考、动态分配思考 Token 长度。
- **GPT-5.1–5.5 演进梯度 (2025.11 - 2026.04)**：
  - **GPT-5.1 / Codex-Max（2025.11）** 引入跨上下文压缩（Compaction）；**GPT-5.3-Codex（2026.02）** 与极速分支 Spark 提速 25%；**GPT-5.4（2026.03）** 首次把 Codex 工程能力、原生 Computer Use 与 1M 上下文合流；**GPT-5.5（代号 Spud，2026.04）** 全面重训基座以支撑长程智能体工作流。
- **GPT-5.6 家族 (2026.07) —— Luna / Terra / Sol 三档矩阵**：
  - **Luna**：轻量高频档，针对低延迟日常会话与简单任务；
  - **Terra**：主力均衡档，兼顾深度代码构建与复杂知识分析；
  - **Sol**：顶级超算档，专供科学定理证明、跨学科突破与复杂多智能体编排。
- **GPT-6 / GPT-6.1 / GPT-6.2 / GPT-6.3 Astra & GPT-Ada (2026.09 - 12)**：
  - 延续 Astra / Terra / Sol 架构分层；**GPT-6.2 Astra & Sol（2026.11.17）** 引入 105 万上下文，刷新 Terminal-Bench-Science 与 ARC-AGI-2 记录；**GPT-6.2 Cyber（2026.12.01）** 接入 Amazon Bedrock；**GPT Image 2.6（2026.11.04）** 支持 SVG/GIF 与涂鸦编辑；**GPT-6.3 Astra（2026.12.11）** 首次原生理解音视频流并引入 Persistent 模式（Terminal-Bench 4.1 达 67.3%）；**12 月 21 日 OpenAI 推出联合研发计划 Voyager 与芯片/科研模型 GPT-Ada（GDPx 达 37.1），同步上线 Daybreak Blue/Red 分层网安防御体系并启用“Critical”网安评级。**

### 1.2 Anthropic：编码统治力、自适应思考与 Claude 5 体系

- **Claude 4 Opus / Sonnet (2025.05)**：
  - 确立“全球最佳编码模型”行业共识的起点，SWE-bench Verified 基准再次大幅刷新纪录。
- **Claude Sonnet 4.5 / Opus 4.5 (2025.09 - 11)**：
  - 巩固长程复杂软件工程与跨文件重构能力。
- **Claude 5 代际 (2026.06 - 09) —— 分层矩阵与自适应思考**：
  - **Fable 5 / Mythos 5（2026-06-09）与 Fable 5.1 / Mythos 5.1（2026-09-01）**：Fable 线面向公众（标配 1M 上下文与常驻自适应思考）；Mythos 线通过 Project Glasswing 仅向受信任机构开放网络安全防御能力；
  - **Opus 5（2026-07-24）**：补齐常规 Opus 档位，主打长程软件工程与智能体任务；
  - 引入**自适应思考机制（Adaptive Thinking）**，支持调节思考预算与 Token 消耗上限。
- **Claude 5.x 细化矩阵 (2026 下半年)**：
  - **Opus 4.7（2026.04）/ Opus 4.8（2026.05）**：Claude 5 前夕的 4.x 收官迭代，正式开启 1M 上下文并强化 ASL-3 长程自主执行；
  - **Opus 5.5 / Sonnet 5.5（2026.09）/ Haiku 5.5（2026.10）**：覆盖端侧极速响应到重载 Agentic 决策；
  - **Fable 5.2 / Mythos 5.2（2026.11.09）**：Fable 5.2 面向公众并内置高风险域降级，Mythos 5.2 继续走受限访问；**Claude Ship & Claude Design（2026.11.23–24）** 进一步将代码审查与原型生成纳入自动化协同流水线；**12 月 10 日 Anthropic 更新前沿风险报告披露内部模型 Model 7 已触发自动化研发（Automated R&D）安全阈值**，暂缓下一代预训练；**12 月 17 日上线科学发现目录 Claude Conjectures（配套 1 亿美元资助）**；**12 月 21 日正式推出 Claude Opus 5.6 与 Claude Sonnet 5.6**（保持 `$4/$20` 与 `$2/$10` 原价与 1M 上下文，强化视觉空间感知并新增交互式 **3D Builds** Artifacts，Sonnet 5.6 成为免费档默认模型），同步发布 **Constitutional AI v2** 新版宪法与自改进限速政策。

### 1.3 Google DeepMind：Gemini 3/4 与全模态流式交互

- **Gemini 3 / 3.1 / 3.5 / 3.8 系列 (2025.11 - 2026.09)**：
  - **Gemini 3 Pro & 3 Flash（2025.11 - 12）** 与 **Gemini 3.1 Pro（2026.02，ARC-AGI-2 达 77.1%）** 显著抬升多模态与逻辑推理上限，Flash 首次在图像中引入自主写代码局部放大的 Agentic Vision；**Gemini 3.5 Flash（2026.05）** 与 **Gemini 3.8 Flash / 3.8 Flash Cyber（2026.09.02）** 在自研 TPU 上推出三档思考控制，兼顾长程软件工程智能体吞吐与受控网络安全漏洞修复；
- **Gemini 4 化学元素矩阵 (2026.09 - 11) —— Argon / Carbon / Hydrogen / Neon 四档体系**：
  - Google DeepMind 在 Gemini 4 代放弃了传统的数字小版本递增命名，转而以化学元素命名，构建了覆盖能力、速度与成本帕累托前沿的四档分级矩阵：
    - **Gemini 4 Argon（2026-09-30）**：面向深度专业与科研场景的高阶长程推理基座；
    - **Gemini 4 Carbon（2026-11-10 官方 Model Card）**：重型高算力旗舰，专攻最困难的多步骤长程推演与跨领域验证；
    - **Gemini 4 Hydrogen（2026-11-12 官方 Model Card）**：极致轻量与超低延迟模型，首创毫秒级原生流式多模态，服务于高并发 API 与边缘端侧；
    - **Gemini 4 Neon（2026-11-18）**：前沿代码与高阶分析智能体，介于 Carbon 与 Hydrogen 之间。具备 1M 上下文，支持 Low / Medium / High / XHigh 四档自适应动态思考（Adaptive Thinking），原生深度集成入 Google Antigravity、Gemini API 与企业开发套件；
    - **Gemini Helium（2026-12-18）与 Gemini Titanium（2026-12-16）**：Helium 接替 Hydrogen 成为 1M 上下文高频并行子智能体主力（五档思考预算）；Titanium 面向 Fairwind Beacon 受审伙伴提供受控前沿网安攻防与自动补丁。
- **Gemini Omni & 12 月多模态工具矩阵 (2026.05 - 12)**：
  - **Gemini Omni 1.2 Flash（2026.11.05）** 支持最长 15 秒 4K 原生配音视频生成；**Nano Banana 3（2026.12.08）** 将图像编辑推进至对象隔离、自动图层拆解、透明背景与可编辑 SVG；**Gemini Transcribe 1 / Live 1（2026.12.10）** 支持单次 8 小时批处理与 8kHz 嘈杂电话实时转写。

### 1.4 Meta：前沿服务与可下载权重的分层策略

- **Llama 4 Scout / Maverick**：延续开放权重传统，授权按版本核实。
- **Muse Spark**：2026-04-08 发布，先进入 Meta AI 与私有 API 预览。Muse Wonder、Ember、Realtime Voice 扩展不同任务档位。
- **Muse Spark Open（2026-10-15）**：816B-A42B，从 Muse Spark 派生，开放权重且使用自有 Muse Model License；[官方发布](https://dev.meta.ai/resources/blog/build-with-muse-spark-open)；与 Apache 2.0 的 Glimmer 路线并行。

策略判断：开放权重和商业服务可以同时存在。不能由产品变化推断未经披露的内部投资压力，也不能由开放一次推出永久开放承诺。

### 1.5 xAI、阿里通义与月之暗面 (2026 年底最新迭代)

- **xAI Grok 4.20 / 4.3 至 4.7（2026.02 - 09）**：
  - 从 **Grok 4.20（2026.02-03，2M 上下文与 Multi-Agent 并行协同）**、**Grok 4.3（2026.04，1M 与 `none–xhigh` 五档可调推理力度）**，演进至基于孟菲斯持续扩容超算的 **Grok 4.5 / 4.6（2026.07 - 08）** 与 **Grok 4.7（2026.09.21，500K 上下文与自我验证纠错）**；
- **阿里巴巴 Qwen3.7-Max（2026.05.20）、Qwen4-Max（2026.11.16）与 Qwen4-35B-A3B（2026.12.04）**：
  - **Qwen3.7-Max** 以 1M 上下文支撑超千次连续工具调用并原生兼容 Anthropic API 协议；**Qwen4-Max** 采用 2.4T 稀疏 MoE 骨干 + 328B N-gram 嵌入架构，单步激活仅 71B（较 Qwen3.8-Max 减少约 25%），支持 1M 全模态上下文，长任务成本降 60%；**Qwen4-35B-A3B** 以 Apache 2.0 发布，35B 主参数激活约 3B（另含 20B n-gram 嵌入和 2B MTP），支持文本、图像、视频和 1M 上下文；实际显存取决于量化与部署方式。[模型卡](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- **MiniMax M2.5 / M2.7（2026.02 - 03）与 M4（2026.12.03）**：
  - 从 229B-A10B 轻量激活架构的 **M2.5**（面向办公套件与代码智能体）与 **M2.7**（引入自演进训练与 Agent Teams），跃迁至 2.74T 总参数 / 66B 激活的原生多模态 MoE **M4（1M 上下文）**，计划分阶段开放权重。
- **Phancy Phai-A1-35B-1M（2026.11.18）**：
  - 基于 Qwen3.6-35B-A3B，全流程在**华为昇腾 NPU** 上通过 4000 沙盒环境完成 GRPO 强化学习与 1M 上下文扩展（Apache 2.0 开源），成为纯国产算力后训练推理代码智能体代表。
- **Allen AI Molmo 3 / MolmoWeb2（2026.12.02–03）与 Salesforce SOV-Omni-1-Mini（2026.12.03）**：
  - 均以 Apache 2.0 开源：**Molmo 3 (4B/8B)** 将度量深度、表面法线与跨视角 3D 空间追踪引入开源 VLM；**MolmoWeb2 (4B/9B/27B)** 基于 Qwen3.5 轨迹与 GRPO 强化学习打造 262K 网页智能体；**SOV-Omni-1-Mini (31.4B)** 将 Whisper 与 Gemma 4 31B 融为语音原生 Speech-to-Action 模型，登顶 τ-Voice 2.0 开源榜首。
- **DeepSeek-V4.1-Flash（1017 & 1214，2026.10 - 12）与 Fish Audio Realtime1-Mini（2026.12.14）**：
  - DeepSeek 于 10 月 17 日以 MIT 协议率先开源 **V4.1-Flash-1017（552B 骨干 + 196B Engram / 8B–16B 激活 / CSA2 与 FP4 KV Cache）**，12 月 14 日再开源升级版 **V4.1-Flash-1214（763B-A8B/16B CED MoE / 1M 上下文）**并首次公开确认采用 NVIDIA GPU 与华为昇腾 950DT 联合训练；**Realtime1-Mini（35B-A3B MoE + 4.86B ATD）** 将 262K 上下文全双工实时打断语音能力推向开源社区。
- **智谱 GLM-4.7 / 5.2 / 5.4（2025.12 - 2026.11）**：
  - GLM-5.3-Flash 面向高频多模态任务；**GLM-5.4（2026.11.23）** 引入共享权重循环层，12 月 2 日 API 上线并在 23 日发布定制许可权重，减少参数存储与计算深度的固定绑定。其质量、成本表现仍需同预算对照。[模型卡](https://huggingface.co/zai-org/GLM-5.4)
- **月之暗面 Kimi K2 Thinking / K2.5 / K2.6 至 K3 / K3.1 Pro / K3.2 Flash（2025.11 - 2026.12）**：
  - Kimi 从 K2 的长程工具调用、K2.5 的原生多模态扩展到 K3.1 Pro（10 月 24 日公布，11 月开放权重）及 12 月 22 日 API 版 K3.2 Flash。与其说是“无限记忆”，不如说将阅读、规划、工具与反复校验放进不同成本的模型档位。[K3.1 Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) · [K3.2 Flash](https://www.kimi.com/en/blog/kimi-k3-2-flash)
- **腾讯混元 Hy4 / Hy4 Flash & 百度 ERNIE 5.5 Flash（2026.11）**：
  - 腾讯混元 Hy4 于 11 月 20 日全量开源，Hy4 Flash（224B-A12B MoE）支持原生视觉与桌面操控；百度发布 280B 稀疏 MoE 开放权重 **ERNIE 5.5 Flash**，聚焦编码、3D 设计与百万上下文智能体。
- **美团 LongCat-2.5（2026.11.04）与 Amazon Ergo（2026.12.01）**：
  - 美团以 MIT 协议开源 **LongCat-2.5（1.6T MoE / 48B 激活）**，统一离散视觉 Token 原生多模态；亚马逊在 AWS re:Invent 2026 发布首款前沿开源权重旗舰 **Amazon Ergo（1.1T MoE / 55B 激活 / 1M 上下文）**，搭配自研 Trainium3SR 与 Bedrock 实现 400–2200 tok/s 高速软件工程智能体执行。

---

## 2. 开源权重与开源许可证谱系矩阵 (2025 - 2026)

在 Meta 战略分化的背景下，2026 年的开源大模型呈现出“**中国主力全面挑大梁、许可证精细化分层、轻量端侧全面繁荣**”的新特征：

```mermaid
graph LR
    subgraph 宽松自由开源 (Permissive Apache 2.0 / MIT)
        DeepSeek[DeepSeek V4.1-Flash / V4 Pro<br/>MIT 协议 / 极限性价比]
        LongCat[美团 LongCat-2.5<br/>MIT 协议 / 1.6T MoE]
        Qwen27B[Qwen3.8-27B / Bonsai 2.5<br/>Apache 2.0 / 27B 与三值化 5.9GB]
        Gemma4[Gemma 4 31B<br/>Apache 2.0 / 内置 Thinking Mode]
        MuseGlimmer[Muse Glimmer 30B<br/>Apache 2.0 / 端侧 Agentic 多模态]
        Inkling[Inkling 2 Mini / Small<br/>Apache 2.0 / 循环与 594B MoE]
        DRTulu[AI2 DR Tulu 2<br/>Apache 2.0 / 深度研究 Agent]
        GLMFlash[GLM-5.3-Flash<br/>MIT 协议 / 端侧极速]
    end

    subgraph 商业化保护 / 专有开放权重
        Ergo[Amazon Ergo<br/>1.1T MoE / 55B 激活 / Trainium3SR]
        GLM53[GLM-5.3<br/>自定义商业限制许可]
        Llama4[Llama 4 Scout/Maverick<br/>月活超额需商业授权]
        Nemotron[Nemotron 3.5 Super VL<br/>NVIDIA 开放权重 / 120B MoE]
        MiniMaxM3[MiniMax M3 / M3.1<br/>428B MoE 专属许可]
    end
```

### 2.1 2026 年主流开源家族与代表版本全景

| 家族 / 机构 | 2026 代表版本 | 许可证类型 | 核心技术特征与历史生态定位 |
| :--- | :--- | :--- | :--- |
| **Amazon (AWS)** | **Amazon Ergo (1.1T-A55B)** | **Ergo 开放权重许可** | 2026-12 AWS re:Invent 重磅开源，专注软件工程与长程 Agent，1M 上下文 + MXFP4/8 |
| **DeepSeek (深度求索)** | **V4.1-Flash / V4 Pro** | **MIT 许可证** (完全自由) | 继 R1 引爆推理浪潮后，在低显存推理与超高性价比 Agent 编码领域持续作为全球开源标杆 |
| **美团 (Meituan)** | **LongCat-2.5 (1.6T-A48B)** | **MIT 许可证** (完全自由) | 2026-11 全量开源（含 W4A4），离散视觉 Token 统一多模态流，专注长程 Agent |
| **Qwen (阿里通义)** | **Qwen4-35B-A3B / Qwen3.8-27B** | **Apache 2.0** (完全自由) | 2026-12 Qwen4-35B-A3B 主干激活约 **3B**，另含 n-gram 与 MTP 参数，支持三模态与 1M 上下文；27B 衍生出 **Ternary Bonsai 2.5（5.93GB）** |
| **Phancy / 港股开源** | **Phai-A1 (35B-1M)** | **Apache 2.0** (完全自由) | 基于 Qwen3.6 在华为昇腾 NPU 完成 4000 沙盒 GRPO 训练，专注代码与 1M 上下文 Agent |
| **Gemma (Google)** | **Gemma 4 31B / E4B / 12B** | **Apache 2.0** (全面宽松开源) | 31B 稠密基座源自 Gemini 3 技术底座，内置思考模式与函数调用，支持 140+ 语言与单卡部署 |
| **Meta** | **Muse Spark Open 816B-A42B / Glimmer 1.5 30B** | **Muse Model License / Apache 2.0** | 可下载旗舰派生权重与端侧版本并行，分别核对许可 |
| **Thinking Machines** | **Inkling 2 Mini (26.4B) / Small (594B)** | **Apache 2.0** (完全自由) | Mini 首创 Looped Transformer；Small 为 594B-A17B 稀疏多模态 MoE，支持 1M 上下文 |
| **AI2 (Allen AI)** | **Molmo 3 (4B/8B) / DR Tulu 2** | **Apache 2.0** (全链路开源) | 2026-12 连续开源深度研究智能体 DR Tulu 2 与 3D 空间感知多模态视觉模型 Molmo 3 |
| **Salesforce** | **SOV-Omni-1-Mini (31.4B)** | **Apache 2.0** (企业语音开源) | Whisper + Gemma 4 31B 音频原生 Speech-to-Action 模型，登顶 τ-Voice 2.0 |
| **NVIDIA** | **Nemotron 3.5 / Cascade 3 / CodonFM** | OpenMDW 1.1 / 开放模型许可 | 120B-A12B 多模态、30B-A3B（1M）、8.49B Decision 决策模型、Kumo TLP 表格模型与 RNA 生命科学基座 |
| **Prime Intellect** | **INTELLECT-4 (284B-A13B)** | **MIT 许可证** (完全自由) | 2026-12 开源递归语言模型（RLM），支持 1M 上下文自我压缩与持久化 Python 内核执行 |
| **GLM (智谱 AI)** | **GLM-5.3-Flash / GLM-5.4** | Flash MIT / GLM-5.4 自定义许可 | 线性—稀疏注意力和共享层循环的两条效率路线 |
| **MiniMax (稀宇科技)** | **M4 (2.74T) / M3 / H3-Image** | 开放权重商业许可 | 2026-12 M4（2.74T-A66B）升级百万原生多模态，配套 10 秒 4K 图像模型 H3-Image |
| **Mistral AI** | **Mistral 5 (NemoChonk) / Large 4** | Mistral 5 开放权重 / Apache 2.0 | 联合 NVIDIA 开源 Mistral 5 Flash (422B-A24B) 与 Nano (95B-A7B)，1M 上下文并守住欧洲主权合规 |
| **OpenAI gpt-oss** | **gpt-oss-20b / 120b** | 开放权重许可 (2025.08 启动) | OpenAI 迫于开源生态压力，通过 Ollama 等渠道开放的部分蒸馏权重 |
| **Kimi (月之暗面)** | **Kimi K3 / K3.1 Pro** | 社区开放权重 | 2.8T MoE（1M 上下文）在 Hugging Face 全量开源，联合 vLLM 实现 Day-Zero 部署 |

> **关键认知：2026 年末开源生态的历史性里程碑（Hugging Face Fall 2026 报告）**
> 公开模型数量与能力差距是不同统计概念。只有统一任务、评测版本、推理预算与成本口径，才能形成有意义的开放权重／闭源比较；不存在被本项目证实的普遍“2–5 个月代差”定律。

---

## 3. 范式级突围：System 1 纯决策模型（Jev 开创的“智能 if 语句”革命）

在 2026 年的大模型技术演进史中，最具备破坏性创新的范式事件并非单纯的“参数扩大”，而是以 **Jev** 为代表的 **“System 1 决策模型（Decision Models）”** 的横空出世。

```
                  两类根本性范式的认知与计算解耦

  维度                 经典自回归 LLM (如 GPT-5 / Claude 5)          System 1 决策特化模型 (如 Jev)
─────────────────────────────────────────────────────────────────────────────────────────────
 核心使命             自由文本续写、逻辑阐述、多轮对话、长篇生成        从海量非结构化状态中抽取确定的结构化离散动作
 输出形式             高变异度非结构化自然语言 (Tokens / Strings)     严格强类型结构 (Typed Decision / Calibrated Probabilities)
 计算耗时             2 秒至数十秒 (慢思考 / 自回归多步串行)          70 毫秒至 500 毫秒 (非自回归单步快速推导)
 确定性与风险         格式容易破坏、存在胡言乱语 (Hallucination)      数学严格校准置信度、零文本冗余、零语法污染
 经典角色定位         人类参谋、论文作者、代码生成专家                代码流水线中的“智能 if 语句”、高频流量调度网关
```

### 3.1 Jev (TypeSafe AI, 2026.09.15)：System 1 决策模型的命名者与破局点

2026 年 9 月 15 日，TypeSafe AI 正式发布 **Jev**：
- **不生成任何自然语言文本**：输入包含多模态上下文、用户操作历史或网络抓取状态的非结构化 Payload；
- **输出强类型决策矩阵**：直接输出带有精准贝叶斯校准概率（Calibrated Probabilities）的枚举项（Enum）、布尔路由信号或结构化评分；
- **极速响应与确定性**：单次推理延迟稳定在 **70ms - 500ms**，可直接无缝嵌入高并发交易系统、智能路由网关、内容风控防火墙或自动化控制流水线；
- **行业震动**：开发者第一次意识到，过去用臃肿的 70B/400B 巨模来做“判断用户是否意图退款”、“挑选调用哪个 API 工具”这类决策，是严重的算力浪费与架构错位。Jev 开创了“**用 System 1 决策特化模型彻底接管系统逻辑分支**”的全新时代。

### 3.2 生态接力：可核实的开源对应物

Jev 之后，"决策模型"迅速成为一个独立品类。可以核实的部分是：开源社区在一周内出现了克隆项目
（其中 Databricks 的 open-Jev 有媒体报道），vLLM 语义路由项目也发布了面向同一场景的
Decision 3.0 系列。但流传较广的若干轻量型号名——`Laya`、`DiffusionGemmaJev`、
`Bespoke Nimble`、`SemIf`、`THX-01`、`One Gemma`——在公开检索与本地 Wikipedia 语料中
均未找到痕迹，本仓库暂不收录，列此待证（欢迎补充一手来源后恢复）。

1. **开源对应物：Decision 3.0 系列（vLLM Semantic Router，2026.10）与 NVIDIA Nemotron 3.5 Decision（2026.12.15）**：
   - Decision 3.0 覆盖 d3 / d3-flash / d3-mini 等尺寸；NVIDIA 于 12 月 15 日以 OpenMDW 1.1 协议开源 **Nemotron 3.5 Decision (8.49B / 128K 上下文)**，专攻智能体高速工具选择与路由分流，刷新 10B 以下决策模型榜首；
   - 定位与 Jev 一致：把"该调哪个工具 / 该走哪个分支"从通用 LLM 中剥离，交给更小、更确定、更低延迟的模型完成。
2. **设计取向收敛**：非自回归单步输出、强类型枚举、校准置信度——这三条正在成为"决策模型"的事实标准。

### 3.3 双系统演进大闭环：从慢思考到快决断

至此，大模型在 2024-2026 年完成了对卡尼曼“双系统认知理论”的完整工程映射：
- **System 2 慢思考**：从 2024 年 o1、2025 年 DeepSeek-R1，演进至 2026 年被深度嵌回 GPT-5 与 Claude 5 的原生自适应推理逻辑；
- **System 1 快决策**：从 Jev 到 Decision 3.0，演化为工业智能体体系中高频、确定、低延迟的骨干调度神经元。

---

## 4. 垂直与领域特化模型（Domain-Specific AI）

通用基座大一统的同时，生物医药、数学工程与垂直工业领域涌现了一批依靠**专属表征与领域物理定律硬约束**构建的非通用重器：

### 4.1 蛋白质、DNA 与生命科学计算

<!-- 2026-11-14 注：VenusPLM / VenusPod 在公开检索与本地语料中均无痕迹，暂不入库，待补一手来源。 -->
- **ESM2 (Meta) 与 EVO2 (Arc Institute)**：
  - Meta ESM2 作为 650M 掩码蛋白质语言模型依然是全球结构生物学任务的基础特征提取经典基线；
  - Arc Institute 的 **Evo2 (evo2_40b)** 拥有 400 亿参数，专攻长基因组跨尺度变异与 DNA 序列生成。
- **NVIDIA 生命科学套件与统一生成模型**：
  - **ProteinMPNN** 与 **Proteina-Complexa 160M (2026.03)**：专攻复杂抗原-抗体复合体结合设计与纳米抗体定向进化；
  - NVIDIA NIM 统一生成架构将酶工程、配体设计与结合能打分整合入模块化工业流程。

### 4.2 医疗、金融与细分设计小特化

- **医疗与生物计算**：**Meditron** 等多阶段循证微调模型之外，Google 于 **2026 年 12 月 3 日发布基于 Gemma 4 的 MedGemma 2（26B MoE / E4B）**，支持医疗工具调用、多步临床推理与离线端侧部署；
- **工业物理、结构化表格与语音特化**：Mistral AI 于 **2026 年 12 月 10 日推出首款碰撞动力学物理基础模型 Crashtral**；NVIDIA 联合 Kumo.AI 于 **12 月 15 日开源表格语言预测模型 Kumo-Labs TLP**（将表格基础模型编码器原生融入 Nemotron 3 Nano 4B）；Cohere Labs 于 **12 月 7 日以 Apache 2.0 开源 Transcribe 2.0（2B）与 Nano（450M）**（NVIDIA 同期推出 2GB 端侧语音助手模型 **Nemotron 3.5 Bolt**）；
- **金融特化**：**FinGPT** 持续深耕量化时序情感抽取、金融图谱推理与多因子投资逻辑审计；
- **小特化潮流（Small Specialized Models）**：
  - **VibeThinker (WeiboAI)** 与 **AesCoder**（利用 GRPO 强化学习针对 Web 界面视觉美感与前端工程代码开展专项优化），代表了 2025-2026 年利用后训练技术打造“小而美、领域天花板”的鲜明技术流派。

---

## 5. 具身智能 (Embodied AI) 与世界模型 (World Models) 的分流大图景

在 2026 年，过去常常被混为一谈的“世界模型”与“具身智能”彻底完成了**叙事与技术分工的清晰解耦**：

```
       世界模型 (World Models)                       具身智能 (Embodied AI)
 ┌─────────────────────────────────┐           ┌─────────────────────────────────┐
 │ 核心任务: 物理规律仿真与空间因果预测 │           │ 核心任务: 多模态感知与实体动作闭环控制│
 │ 关注点: "如果球滚落，世界如何变化?"  │           │ 关注点: "机械手该以何种力道抓起杯子?" │
 │ 技术路线: 视频 Token 扩散 / 3D 高斯 │           │ 技术路线: VLA 架构 / 流匹配 / 强化学习│
 │ 典型代表: Genie 3 / Cosmos / GWM │           │ 典型代表: GR00T / π₀ / Helix / GO-2  │
 └─────────────────────────────────┘           └─────────────────────────────────┘
```

### 5.1 具身智能基础模型：从视觉语言到动作（VLA）与流匹配（Flow Matching）

- **Google DeepMind: Gemini Robotics ER 2 (2026.07)**：
  - 具身推理升级：实时视频理解、任务进度跟踪、低延迟编排（Gemini Live API）与多机器人协作，首次通过 API 向开发者开放。
- **NVIDIA: GR00T N1 (2025.03)**：
  - 依托 Isaac Sim 物理仿真平台与数万台人形机器人实时遥操作数据预训练，成为全球机器人厂商通用大脑的标杆平台。
- **Physical Intelligence (π): π₀ / π₀.₅ / π₀-FAST / π0.7**：
  - 彻底抛弃低频的离散动作 Token 化，采用**流匹配（Flow Matching）连续动态扩散机制**，实现了机器人机械手的高频（50Hz+）丝滑控制，在折衣服、洗碗、装箱等非结构化家政场景展现出惊人泛化力。
- **Figure AI Helix & Skild AI Skild Brain & 1X Redwood**：
  - 推动工业人形机器人进入汽车总装流水线与精密仓储。
- **中国具身智能先锋矩阵**：
  - 智元 **GO-2**、自变量 **WALL-A**、智平方 **GOVLA**、星海图 **G0 Plus / Fast-WAM** 构成中国具身机器人算法与本体协同的第一梯队。

### 5.2 世界模型：从生成像素走向可交互物理引擎

- **Google DeepMind Genie 3 (2026)**：
  - 参数超 110 亿，输入单张概念设计草图即可实时动态生成**完全可被键盘操控游玩的 3D 交互世界帧序列**，隐式掌握了碰撞体积与重力加速度法则。
- **NVIDIA Cosmos / Cosmos 3 (2026)**：
  - 采用 **MoT (Mixture of Trainers)** 架构的全模态物理 AI，支持工业级数字孪生工厂与自动驾驶极端 Corner Case 的精准动力学演化推演。
- **Runway GWM-1 Worlds & 腾讯 HY-World 2.0**：
  - 支持无限镜头漫游的沉浸式 3D Rollout；腾讯开源首个高保真 3D 世界模型。
- **阿里三界世界模型与李飞飞 World Labs**：
  - 阿里布局 **Qwen-AgentWorld（语言逻辑世界）/ HappyOyster（虚拟沙盒世界）/ Qwen-RobotWorld（实体物理世界）**；
  - 李飞飞创办的 **World Labs (Marble)** 引入原生 3D 高斯泼溅（3DGS），将单目图像实时重建为支持任意视角的物理空间；Stanford/NVIDIA **PointWorld** 探索 3D 点云连续流建模。

---

## 6. 生成式媒体与文生视频矩阵 (2025 - 2026)

- **OpenAI Sora 2 (2025 - 2026)**：
  - 实现最高 60 秒、1080p 分辨率的多镜头连续叙事，并且实现了**原生环境音效与台词唇形音频端到端同步生成**。
- **专业影视与消费社交阵营**：
  - **Runway Gen-4.5 / Aleph**：专攻分镜一致性与专业影视级精准局部重绘（Inpainting）；
  - **Pika 2.5**：主打 5 秒极速渲染与病毒式社交特效；
  - **中国视频模型梯队**：快手 **可灵 (Kling 3.0)**、MiniMax **海螺 (Hailuo 02)**、阿里 **万相 / HappyWan（Wan 4.0，2026.12 率先支持 45 秒单次 1080p 直出）** 与字节跳动 **即梦 AI / Seedance 2.6（2026.12 发布，旗舰版支持 4K；官方 API 单次最长 30 秒、支持全模态参考及延长）[API 指南](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh&redirect=1)** 在运镜控制、物理刚体运动与人物面部真实度上稳居全球前列；
  - **Google Veo 3.1 & Gemini Omni**：融合 YouTube 高清多模态语料，推动多模态实时交互创作。

---

## 7. 编码 Agent 与工具层（Harness 决定模型终极效能）

在 2026 年，软件工程基准（如 SWE-bench Multimodal、RepoEval）的竞争已不仅取决于模型参数权重，更取决于包裹在模型外部的**执行架构与测试沙盒（Harness Layer）**：

```
                    现代编码智能体 (Coding Agent) 架构栈

   ┌─────────────────────────────────────────────────────────────┐
   │            人机交互界面 / 编辑器中枢 (UI Interface)         │
   │  Claude Code / Cursor / GitHub Copilot / OpenCode / Devin   │
   └──────────────────────────────┬──────────────────────────────┘
                                  ▼
   ┌─────────────────────────────────────────────────────────────┐
   │         测试与调度框架层 (Agent Harness & Orchestration)     │
   │  - 动态检索切片 (Repo Indexing)   - 自动化终端命令重试与回溯 │
   │  - 测试用例自动生成与验证 (Self-Test) - Linting / 编译反馈闭环│
   └──────────────────────────────┬──────────────────────────────┘
                                  ▼
   ┌─────────────────────────────────────────────────────────────┐
   │             核心模型大脑 (Model Intelligence)               │
   │  Claude 5 Sonnet / GPT-5.3-Codex / Qwen3-Coder / DeepSeek-V4│
   └─────────────────────────────────────────────────────────────┘
```

1. **核心认知：同一模型在不同 Harness 下能力断代**：
   - 评测证实：同一个底层模型（如 Claude 4.5 Sonnet），在缺乏工具回溯反馈的裸调用模式下 SWE-bench 得分可能仅为 35%；而在配备了语义代码图索引、测试用例自编译与动态错误回溯机制的高级 Harness（如 Claude Code 或 Cursor Cloud Agent）协同下，基准得分可跃升至 **70% 以上**。
2. **主要生态代表**：
   - **Anthropic Claude Code**：紧密结合终端 Bash 环境与 MCP 协议的官方自主编码代理；
   - **OpenAI Codex CLI / Cloud** 与 **GitHub Copilot CLI / Cloud Agent**；
   - **全自动软件工程师产品**：Cursor / Cursor Cloud Agent、Devin、Jules；
   - **开源智能体框架**：OpenCode、OpenHands、Cline。

---

> 📚 本章引用与一手来源见 [references.md](references.md)；数据字段规范见 [schema.md](../data/schema.md)。


---

## 年末补遗：截至 2027-01-01 的五条可检验趋势

1. **循环是算力复用，不是免费智能。** MOBIUS-1 Flash（2026-12-28）复用 32 层中的 12 层，形成 44 层执行深度；Grok 5（12-31）是 1.8T 循环 Transformer 的受限 Beta，Dory2.0 是 4B 可变迭代研究。观察同显存的质量—成本，而不是“等效层数”。[MOBIUS-1](https://vllm-sr.ai/blog/mobius-1-flash/) · [Grok 5](https://spacexsi.com/news/grok-5) · [Dory2.0](https://research.nvidia.com/labs/nemotron/dory2.0/)。
2. **控制面与生成面开始分工。** Gemini Decision 2、Granite Switch 与 MOBIUS-1 Flash 面向结构化决策，而非额外生成大量文本。是否赢过通用小模型仍需固定准确率、推理硬件及批量的对照。[Gemini Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) · [Granite Switch](https://huggingface.co/ibm-granite/granite-switch-4.2-preview)。
3. **多模态从“接收不同输入”走向“持续交互”。** Inkling Interaction、MiniCPM-o 5.5 与 LLaDA3.0-Live 代表对话流和后台工具并行。观察中断、恢复及长任务可靠性，不把演示当成普遍可用性。[Inkling](https://thinkingmachines.ai/news/inkling-interaction/) · [MiniCPM](https://huggingface.co/openbmb/MiniCPM-o-5_5) · [LLaDA Live](https://www.inclusion-ai.org/LLaDA-Research/blog/llada3-live/)。
4. **开放权重不等于无条件开源。** Muse Spark Open、GLM-5.4、MiniMax M3.1 Flash、openPangu-2.0 都已发布可下载权重，但各有不同许可与运行需求，不能仅按下载量或标签判断商用可部署性。
5. **路线不是国别。** Agnes、LLM-jp、LG、IBM 等补充了区域语言、科研透明及企业控制等竞争维度。中国和美国覆盖是主线，但不应把其余国家的进展视为附注。

本次具体新增记录和旧项修正见 [2027-01-01 数据核查报告](review-2027-01-01.md)；这里的趋势为本项目判断。
