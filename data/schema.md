# 数据字段与契约（data/schema.md）

> 所有结构、枚举、排序、机构别名、字长与链接校验均由 [`tools/validate.py`](../tools/validate.py) 自动执行，**不再在文档中重复维护枚举清单**。

## 唯一数据源与构建

- `data/timeline.json`、`data/company-profiles.json`、`data/snapshots.json` 是仅有的手写数据源；
- 对应的 `.js` 产物由 [`tools/build_timeline_js.py`](../tools/build_timeline_js.py) 编译生成，禁止手工修改；
- 提交前本地运行（与 CI [validate.yml](../.github/workflows/validate.yml) 一致）：

```bash
python tools/build_timeline_js.py
python tools/validate.py --strict --check-append-only
node --check assets/app.js && node --test tests/frontend.test.mjs
```

## 无法完全由脚本取代的编辑判断准则

1. **`id` 稳定性**：采用小写英文 + 连字符（`^[a-z0-9-]+$`），一旦合并尽量不改名，避免外部书签或文档引用失效。
2. **`name` 并列粒度**：同一代小规模同月变体用 ` / ` 并列（如 `Grok 4 / 4 Fast / 4.1`）；跨代或定位/授权显著不同时拆分为独立条目。
3. **`company` 与 `countryGroup`**：按既有规范机构名填写（具体映射表见 `validate.py`）；聚合统计以 `docs/07` 机构表或 `countryGroup`（`CN`/`US`/`EU`/`other`）为准。
4. **`entryType` 分层边界**：`model` 仅用于具备版本标识的模型与模型家族；论文范式、注意力/记忆机制放 `architecture`；推理引擎、算子与集群算力放 `infrastructure`；宿主软件与工具链放 `product`；标准协议放 `protocol`；行业事件放 `event`。
5. **`parameters` 与 `contextWindow` 口径**：模型参数未知写 `未公开`（不要写 `N/A` 或 `—`）；非模型条目写 `N/A`；非文本模态在 `contextWindow` 写模态容量或 `N/A`。
6. **`highlight` 写作标准**：提炼“为什么它重要”与可验证的技术拐点，避免空洞营销词；建议 60–120 字（校验硬边界为 30–160 字）。
7. **`source` 溯源标准**：2025 年及以后新增条目必须附一手来源（官方公告、arXiv 论文或官方仓库），仅挂 Wikipedia 会被 `--strict` 拦截。


## 精确日期与发布形态（逐步补齐，不改历史月份）

- `date` 仍为 YYYY-MM，决定月度时间线。若一手来源明确到日，可附 `releaseDate`（YYYY-MM-DD，必须同月）；不明确则省略，不猜测具体日。
- `releaseStage` 可选：`announced` 宣布、`preview` 预览、`api` API 上线、`weights` 权重发布、`research` 研究成果、`product` 产品上线、`unknown` 未确认。模型发布形态与授权类型不是同一字段。
- `sourceCheckedAt` 可选：YYYY-MM-DD，记录实际人工核查来源的日期，而非数据生成日期。`source` 应指向对应版本的一手页面，模型卡须核实发布机构和具体模型 ID。
- 2027 年及以后统一用“前沿演进 YYYY”，后续有真实的技术共识时再命名；不因年界而复用 2026 年阶段。

## 时光胶囊证据日志

`data/snapshots.json` 的 `id`、`capturedAt`、`topic`、`originalView` 以及已有观察均不可覆写。复盘结论仍由 `status`、`statusLabel`、`reviewedAt` 与 `retrospective` 表示；待验证记录的 `reviewedAt` 为 null。出现新案例时优先向可选的 `observations` 数组按观察日期追加：

```json
{
  "id": "example-2027-01-01",
  "observedAt": "2027-01-01",
  "effect": "neutral",
  "note": "这里只示范结构：记事实、解释其关联、写明尚未证明什么。",
  "sources": ["https://example.com/"]
}
```

`effect` 取值为 `supports`（支持线索）、`challenges`（反向线索）、`mixed`（混合证据）、`neutral`（中性观察）。该字段只表示证据方向，不是预测的最终裁决。旧观察不得删除、重排、改写；纠错需要新观察、附清晰的来源与说明。

## 更新步骤

1. 编辑 JSON 原始数据，查证并保留来源；运行 `python tools/source_report.py` 获取未补齐来源的待办（只统计链接，不自动认定真实性）。
2. 运行 `python tools/sync_counts.py` 同步 README / 页面简介 / 胶囊章的派生计数、页面日期范围（不会改正文观点或历史 JSON）。
3. 重新生成浏览器脚本：`python tools/build_timeline_js.py`。
4. 按上文命令校验，另运行 `python -m unittest discover -s tests -p 'test_*.py'`。CI 对比 PR 的真实基线或主分支推送的前一提交，避免把当前版本与自身比较。

