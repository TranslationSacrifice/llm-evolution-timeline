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
