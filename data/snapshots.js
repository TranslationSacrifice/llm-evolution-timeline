// 由 tools/build_timeline_js.py 自动生成，请勿手工编辑。
window.TIMELINE_SNAPSHOTS = [
  {
    "id": "retro-2023-moat-closed-vs-open",
    "capturedAt": "2023-05",
    "topic": "开源 vs 闭源护城河",
    "originalView": "2023 年春夏行业主流认为“谷歌和 OpenAI 没有护城河，但开源模型只能做微调玩具，顶级前沿智能（如 GPT-4）与开源之间存在不可逾越的算力与工程鸿沟”。",
    "status": "reversed",
    "statusLabel": "🔄 已被反转",
    "reviewedAt": "2026-12",
    "retrospective": "2025–2026 年 DeepSeek-R1/V4、Qwen3/3.8、Kimi K3.1 Pro、美团 LongCat-2.5 与 Amazon Ergo 证明，开源权重不仅能打平甚至在性价比与代码/Agent 专项上反超同步商业版。截至 2026-11 Hugging Face 报告，开源与顶级闭源代差已压缩至 2–5 个月，成本仅为十分之一。"
  },
  {
    "id": "retro-2023-meta-open-lighthouse",
    "capturedAt": "2024-07",
    "topic": "Meta 开源战略定力",
    "originalView": "LLaMA 3.1 405B 发布时，社区普遍相信“Meta 将无限期充当硅谷最坚定的开源权重灯塔，把前沿大模型免费作为基础设施铺向全行业”。",
    "status": "reversed",
    "statusLabel": "🔄 已被反转",
    "reviewedAt": "2026-12",
    "retrospective": "2026 年初 Meta 原 Llama 5 继任线（内部代号 Avocado）转为闭源商业 API（Muse Spark / Wonder / Ember），仅保留 Muse Glimmer 等端侧开源分支。开源生态主引擎转向中国实验室（DeepSeek、Qwen、Kimi、LongCat）及 AWS Ergo、AI2、Thinking Machines 等多极力量。",
    "observations": [
      {
        "id": "obs-2027-01-01-meta-open-correction",
        "observedAt": "2027-01-01",
        "effect": "challenges",
        "note": "2026-10-15 Meta 已发布 Muse Spark Open（816B，激活约42B）并提供权重和自有 Muse Model License。此前复盘所称仅保留端侧开源分支不准确；应区分闭源旗舰 API、开放权重及许可证限制，不能据此说 Meta 永久退出开放权重。原记录保留供溯源。",
        "sources": [
          "https://dev.meta.ai/resources/blog/build-with-muse-spark-open"
        ]
      }
    ]
  },
  {
    "id": "retro-2024-transformer-replacement",
    "capturedAt": "2024-05",
    "topic": "后 Transformer 架构替代论",
    "originalView": "Mamba / Mamba-2 与 RWKV 爆火时，流行一种预期：“O(N²) 注意力即将过时，状态空间模型（SSM）或线性 RNN 将在两年内全面取代 Transformer”。",
    "status": "partial",
    "statusLabel": "⚖️ 部分兑现 / 演进合流",
    "reviewedAt": "2026-12",
    "retrospective": "纯 SSM 并没有完全消灭 Transformer，而是演变成两大新路径：① 混合架构成为主流（Jamba、Nemotron 3 Nano Mamba-MoE、Kimi Linear/KDA）；② 权重共享循环计算（Looped Transformer，如 Inkling 2 Mini、GLM-5.4）重新定义计算深度。"
  },
  {
    "id": "retro-2024-1bit-ternary-toy",
    "capturedAt": "2024-03",
    "topic": "极低比特 / 三值权重实用性",
    "originalView": "BitNet b1.58 论文发表之初，工程界普遍持怀疑态度，认为“三值权重 {-1, 0, +1} 只是学术压缩实验，在复杂多模态与 20B+ 规模下必然大幅掉点”。",
    "status": "confirmed",
    "statusLabel": "✅ 落地突破",
    "reviewedAt": "2026-12",
    "retrospective": "2026 年 11 月 PrismML 发布 Ternary Bonsai 2.5（27B），通过 Hadamard 变换将 Qwen3.8-27B 压缩至 ~1.76-bit（仅 5.93GB）并保留 262K 上下文与多模态能力，证明极低比特已具备端侧生产实用性。"
  },
  {
    "id": "retro-2024-context-solves-everything",
    "capturedAt": "2024-06",
    "topic": "无限上下文万能论",
    "originalView": "Gemini 1.5 Pro 推出 1M–2M 上下文时，业内一度认为“只要把整个代码库和公司文档全塞进 Prompt，RAG、Agent 记忆系统与工具框架都会消失”。",
    "status": "reversed",
    "statusLabel": "🔄 已被修正",
    "reviewedAt": "2026-12",
    "retrospective": "到 2026 年底，1M 上下文已成为旗舰模型标配（GPT-6.2、Qwen4-Max、Amazon Ergo、Kimi K3.1），但延迟、成本与注意力衰减证明‘全量塞入’并非最优解，反而催生了更精密的 Agent Harness（如 dsh、oh-my-pi）与测试时记忆架构。"
  },
  {
    "id": "snap-2026-12-loop-transformer",
    "capturedAt": "2026-12",
    "topic": "Looped Transformer 是否会开启新 Scaling Law？",
    "originalView": "2026 年 11 月末，Thinking Machines Inkling 2 Mini（24 层循环 3 次等效 48 层）与智谱 GLM-5.4（~750B 权重共享循环实现 2T–3T 级推理）接连登场。当下（2026-12）我们判断：‘用循环推理深度换取参数显存体积’有望成为继 Test-Time Compute 之后的第三条 Scaling 曲线。",
    "status": "pending",
    "statusLabel": "⏳ 写给未来 (2026-12)",
    "reviewedAt": null,
    "retrospective": "待 2027–2028 年验证：循环 Transformer 是成为 2027 年端侧与超大模型的主流架构，还是因串行延迟与 KV Cache 复用瓶颈而退居特定推理场景？",
    "observations": [
      {
        "id": "obs-2027-01-01-mobius-loop",
        "observedAt": "2027-01-01",
        "effect": "supports",
        "note": "2026-12-28 发布的 MOBIUS-1 Flash 复用中间 12/32 层两次，执行 44 层；9B 多模态决策模型。单例说明参数共享与任务专门化可组合，尚不能证明第三条 Scaling Law 或主流地位。",
        "sources": [
          "https://vllm-sr.ai/blog/mobius-1-flash/"
        ]
      }
    ]
  },
  {
    "id": "snap-2026-12-system1-vs-tiny-llm",
    "capturedAt": "2026-12",
    "topic": "System 1 决策模型 vs 超廉价轻量 LLM",
    "originalView": "2026 年 9–11 月出现两条路径正面交锋：一派是以 Jev / Decision 3.0 为代表的‘不生成文本的 System 1 强类型决策模型’；另一派是 Meta Muse Ember（$0.10/$0.50）、Gemini 4 Hydrogen 与 1.76-bit 三值化小模型。当下观察：短期内 System 1 专精模型在风控与高频路由上确定性占优。",
    "status": "pending",
    "statusLabel": "⏳ 写给未来 (2026-12)",
    "reviewedAt": null,
    "retrospective": "待未来验证：2027–2028 年，‘纯决策非文本模型’会独立成长为一个庞大产业，还是被极速、超低价且支持原生 Structured Outputs 的微型通用模型吞并？",
    "observations": [
      {
        "id": "obs-2027-01-01-mobius-decision",
        "observedAt": "2027-01-01",
        "effect": "supports",
        "note": "MOBIUS-1 Flash 官方报告 Decision Bench 准确率 93.1%（BF16 自测）；2,000 token 输入、单 MI325X、FP8 的单问题中位延迟 70ms。精度与延迟来自不同设置，不能当作同一条件下的准确率-延迟前沿，更未证实赛道独立。",
        "sources": [
          "https://vllm-sr.ai/blog/mobius-1-flash/",
          "https://decisionbench.ai/"
        ]
      }
    ]
  },
  {
    "id": "snap-2026-12-harness-determinism",
    "capturedAt": "2026-12",
    "topic": "Agent Harness 决定论的生命周期",
    "originalView": "2026 年软件工程领域形成了‘Harness 决定模型一半战斗力’的共识（Claude Code、oh-my-pi、DeepSeek Harness dsh、Factory Droid、OpenClaw）。当下判断：同一模型在不同 Harness 下 SWE-bench 差距仍达 30%–50%。",
    "status": "pending",
    "statusLabel": "⏳ 写给未来 (2026-12)",
    "reviewedAt": null,
    "retrospective": "待未来验证：当基座模型通过更深度的环境强化学习内化自我纠错与代码索引能力后，外部 Agent Harness 会变薄成薄薄一层 CLI 原语（回归 Pi 哲学），还是进化成完整的‘Agent 操作系统’？"
  },
  {
    "id": "snap-2026-12-data-wall-and-sim-rl",
    "capturedAt": "2026-12",
    "topic": "人类语料枯竭与仿真环境 RL 突围",
    "originalView": "2025–2026 年预训练公开文本语料已逼近极限，但 2026 年末我们看到 Allen AI DR Tulu 2（DR-Anything 仿真环境）与 Genie 4 世界模型等新解法兴起。当下判断：行业正从‘爬取互联网静态语料’全面转向‘交互式仿真环境 + 可验证反馈强化学习’。",
    "status": "pending",
    "statusLabel": "⏳ 写给未来 (2026-12)",
    "reviewedAt": null,
    "retrospective": "待未来验证：仿真合成与环境自博弈能否彻底绕过模型自噬崩溃（MAD），维持智商指数级增长，抑或在非可验证领域遇到新的天花板？"
  },
  {
    "id": "snap-2026-12-embodied-chatgpt-moment",
    "capturedAt": "2026-12",
    "topic": "具身智能何时迎来‘ChatGPT 时刻’？",
    "originalView": "截至 2026 年 12 月，具身与世界模型基础设施已相当完备（Genie 4、Cosmos 3、Gemini Robotics ER 2、π₀、GR00T N1、Figure Helix、智元 GO-2），但仍主要停留在工业总装试产与实验室高难度演示。",
    "status": "pending",
    "statusLabel": "⏳ 写给未来 (2026-12)",
    "reviewedAt": null,
    "retrospective": "待未来验证：真正进入普通家庭、具备高泛化家务与物理操作能力的通用具身机器人，究竟会在 2027–2028 年爆发，还是受限于触觉硬件、电池续航与长尾物理安全而需要更长周期？"
  },
  {
    "id": "snap-2026-12-open-weights-geopolitics",
    "capturedAt": "2026-12",
    "topic": "多极开源新格局能否长期维持？",
    "originalView": "2026 年末形成了‘中国开源主力（DeepSeek/Qwen/Kimi/GLM/LongCat/ERNIE/Hunyuan）+ 美国新入局者（Amazon Ergo/Thinking Machines/AI2/NVIDIA）’共同对抗闭源巨头的罕见开放格局，开源与闭源差距仅 2–5 个月。",
    "status": "pending",
    "statusLabel": "⏳ 写给未来 (2026-12)",
    "reviewedAt": null,
    "retrospective": "待未来验证：随着千兆瓦级算力集群（如 Stargate、Trainium3SR）与下一代 万亿美元级训练投入拉开序幕，开源阵营能否继续守住 2–5 个月的代差红线？"
  },
  {
    "id": "snap-2026-12-cn-wedges-flywheel",
    "capturedAt": "2026-12",
    "topic": "中国四强“错位破局”路线能否跑通终局？",
    "originalView": "截至 2026 年底，中国四大路线呈现出极清晰的‘起点错位’：字节豆包另辟蹊径以拟真语音与‘厘时代’吞吐吃下下沉国民 App 再反哺基座（Seed 2.1/小豆）；DeepSeek 死磕 MLA/FP8 与纯 RL CoT 推理并坚持 MIT 平权；Kimi 用 200 万字长文本单刀刺穿后再转入 KDA 线注意力与 2.8T MoE 开源；阿里 Qwen 则靠全尺寸 Apache 2.0 生态铺满全球水电煤。",
    "status": "pending",
    "statusLabel": "⏳ 写给未来 (2026-12)",
    "reviewedAt": null,
    "retrospective": "待 2027–2029 年回看：是字节这种‘超级入口流量飞轮反哺基座’笑到最后，还是 DeepSeek/Qwen 这种‘底层算法/全栈开源标准制定者’建立更深的护城河，抑或各自在不同商业层形成稳定分工？"
  },
  {
    "id": "snap-2026-12-cloud-open-chip-leverage",
    "capturedAt": "2026-12",
    "topic": "巨头新打法：用免费开源前沿模型拉动自研算力芯片消耗",
    "originalView": "2026 年 12 月 AWS re:Invent 出现耐人寻味的一幕：亚马逊放出 1.1T 前沿开源模型 Amazon Ergo，并与自研 Trainium3SR 深度耦合跑出 400–2200 tok/s；Google 也一边闭源 Gemini 4、一边用 Apache 2.0 开源 Gemma 4 31B 铺开发者生态。当下本质：云巨头已看透‘单靠卖封闭模型权重难持久，用顶级开源权重引爆自研芯片推理吞吐才是终极杠杆’。",
    "status": "pending",
    "statusLabel": "⏳ 写给未来 (2026-12)",
    "reviewedAt": null,
    "retrospective": "待未来验证：2027–2028 年，这一‘开源前沿模型 × 自研 ASIC 芯片’飞轮是否会倒逼其他云巨头与 Meta 再次调整开源策略？"
  },
  {
    "id": "snap-2027-01-loop-adoption",
    "capturedAt": "2027-01",
    "topic": "循环架构的衡量单位是复用增益，而非等效层数",
    "originalView": "2027-01-01 预测：截至 2027-12-31，至少三个不同机构的新模型权重或可复现技术报告将明确采用推理时共享权重的跨层重复执行（不把普通自回归、投机解码或同层多轮调用算作循环架构），且至少两项给出同任务、同显存预算的非循环对照，循环方案质量不降且成本或延迟至少一项更优。若公开证据不足三家或对照不足两项，此预测不兑现；不能用等效层数代替增益。",
    "status": "pending",
    "statusLabel": "⏳ 待 2027 年末验证",
    "reviewedAt": null,
    "retrospective": "待 2027-12-31 统计新机构与受控对照。基线案例：MOBIUS-1 Flash；发布公告不是性能复现。"
  },
  {
    "id": "snap-2027-01-decision-frontier",
    "capturedAt": "2027-01",
    "topic": "决策模型能否守住成本—准确率前沿",
    "originalView": "2027-01-01 预测：截至 2027-12-31，至少一款新发布的专用决策模型会在冻结的 Decision Bench 2026-12 题目版本上，相比同期 14B 以下通用模型，在准确率相差不超过 1 个百分点时实现至少 2 倍推理吞吐优势。要求同硬件、精度、批量、输入长度与预算、独立可复现；若有完整可比测量但所有专用模型都无此优势则不兑现，无可比测量则证据不足，不强行下结论。",
    "status": "pending",
    "statusLabel": "⏳ 待 2027 年末验证",
    "reviewedAt": null,
    "retrospective": "待统一评测协议；另列校准误差、P95 延迟及每正确决策成本，不能拼接不同精度的厂商自测指标。"
  },
  {
    "id": "snap-2027-01-harness-delta",
    "capturedAt": "2027-01",
    "topic": "Harness 会变薄，系统边界不会消失",
    "originalView": "2027-01-01 预测：截至 2027-12-31，至少两款公开的通用基座模型在 SWE-bench Verified 固定 500 题、同工具权限、同推理预算或计费上限下，使用可复现的精简 Harness 与完整 Harness，后者的实际解题率优势将低于 10 个百分点；但到时至少三家不同机构的正式 Agent 工具仍提供可审计的执行隔离及工具权限控制。充分可比实验若至少两款均显示完整 Harness 优势不低于 10 个百分点，前半预测不兑现；安全能力仅宣传无实现不计。",
    "status": "pending",
    "statusLabel": "⏳ 待 2027 年末验证",
    "reviewedAt": null,
    "retrospective": "分别评估基座能力与运行时治理；记录模型版本、轨迹和 token/工具调用成本，缺乏配对评测则标记证据不足。"
  },
  {
    "id": "snap-2027-01-open-weights-gap",
    "capturedAt": "2027-01",
    "topic": "开放权重追赶的不是一个万能榜单",
    "originalView": "2027-01-01 预测：以 SWE-bench Verified 和 ARC-AGI-3 Standard 两个不同任务作切面，截至 2027-12-31，至少一项基准上有可下载权重的模型能在相同评测版本、Harness 与预设推理预算内，解题率距仅 API 模型最高值不超过 10 个百分点。若两项均有充分、同口径公开结果且开放权重差距均大于 10 点则不兑现；无法统一预算、动态版本或提交协议时不能给出结论。不以单个同分榜单宣称整体智能追平。",
    "status": "pending",
    "statusLabel": "⏳ 待 2027 年末验证",
    "reviewedAt": null,
    "retrospective": "待 2027 年末双基准核验；开放权重不自动等于 OSI 开源，分开记录许可证与可下载性。"
  },
  {
    "id": "snap-2027-01-agent-interoperability",
    "capturedAt": "2027-01",
    "topic": "Agent 生态的争夺将从模型 API 延伸到互操作层",
    "originalView": "2027-01-01 预测：截至 2027-12-31，至少三家不同机构正式发布、实际可用的 Agent 宿主同时支持 MCP 工具连接与 A2A 跨 Agent 任务通信，并至少公开两组跨机构、无需专用适配器的可复现互操作示例；只有协议宣言、SDK 下载量或同厂演示不算。到期证据未达此阈值则预测未兑现。",
    "status": "pending",
    "statusLabel": "⏳ 待 2027 年末验证",
    "reviewedAt": null,
    "retrospective": "以正式实现和跨独立供应商示例为准，MCP 是工具/上下文层，A2A 是 Agent 通讯层，不混作模型参数。"
  }
];
