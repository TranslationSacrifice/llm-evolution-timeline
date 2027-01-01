# 贡献指南 (Contributing Guide)

欢迎向 **LLM Evolution Atlas** 提交补充与事实修正。数据字段与四层分类定义见 [`data/schema.md`](data/schema.md)，引用标准见 [`docs/references.md`](docs/references.md)。

## 提交前必跑（CI 门禁）

```bash
python tools/sync_counts.py
python tools/build_timeline_js.py
python tools/validate.py --strict --check-append-only
python -m unittest discover -s tests -p 'test_*.py'
node --check assets/app.js && node --test tests/frontend.test.mjs
```

## 协作分工与审稿标准

1. **里程碑补充**：在 `data/timeline.json` 增补记录并视情况更新对应 `docs/` 章节，2025+ 新增条目须提供一手 `source`。
2. **事实修正**：涉及参数量、上下文窗口、发布年月或开源协议争议时，在 PR 描述中附官方或论文链接；查无实据条目按 [`docs/references.md`](docs/references.md) 第四节处理。
3. **前端改动**：全部交互逻辑位于 [`index.html`](index.html)、[`assets/app.js`](assets/app.js) 与 [`assets/style.css`](assets/style.css)，改动须同步通过 `tests/frontend.test.mjs`。

## 时光胶囊 Append-Only 原则

[`docs/11-time-capsule-and-verdicts.md`](docs/11-time-capsule-and-verdicts.md) 与 [`data/snapshots.json`](data/snapshots.json) 用于封存各时代现场判断：

- **历史原话只追加不篡改**：既有记录的 `id`、`capturedAt`、`topic` 与 `originalView` 严禁删除或修改（已由 CI `--check-append-only` 自动拦截）；
- **通过复盘字段迭代认知**：后日验证或反转时，仅更新对应条目的 `status`、`statusLabel`、`reviewedAt` 与 `retrospective`，或在 `docs/11` 追加新章节切片。新案例优先追加到 `observations`（具体格式见 [数据契约](data/schema.md)），已有观察不能修改、删除或重排。
