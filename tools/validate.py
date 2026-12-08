# -*- coding: utf-8 -*-
"""校验 data/*.json 结构、前后端枚举一致性、Markdown 链接与文档统计同步。

用法：
    python tools/validate.py                      # 输出错误与警告；error 返回码 1
    python tools/validate.py --strict             # 新增未入基线的警告也算失败（CI 默认）
    python tools/validate.py --check-append-only  # 对比 Git 基线检查 snapshots.json 只追加不篡改
"""
import json
import os
import re
import subprocess
import sys
from urllib.parse import urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")
JSON_PATH = os.path.join(DATA_DIR, "timeline.json")
PROFILES_PATH = os.path.join(DATA_DIR, "company-profiles.json")
SNAPSHOTS_PATH = os.path.join(DATA_DIR, "snapshots.json")
BASELINE_PATH = os.path.join(ROOT, "tools", "strict_baseline.json")

CATEGORIES = {
    "Foundation", "Dense LLM", "MoE", "Reasoning", "Multimodal", "Agent / 工具生态",
    "代码专精", "文生视频", "图像生成", "语音 / 音频", "具身智能", "世界模型",
    "Efficiency/Edge", "领域特化", "Embedding / 检索", "安全与对齐", "Infrastructure",
    "System 1 / 决策特化",
}
LICENSE_TYPES = {"open", "closed", "other"}
ENTRY_TYPES = {"model", "architecture", "product", "protocol", "event", "infrastructure"}
COUNTRY_GROUPS = {"CN", "US", "EU", "other"}
ERAS = {
    "范式奠基 2017–2019",
    "尺度定律与对齐 2020–2022",
    "寒武纪爆发 2023",
    "多模态与效率 2024",
    "推理革命与智能体 2024Q4–2025",
    "前沿演进 2025",
    "超级模型与具身 2026",
}
NON_TEXT_CATEGORIES = {
    "图像生成", "文生视频", "语音 / 音频", "具身智能",
    "世界模型", "领域特化", "Embedding / 检索", "System 1 / 决策特化",
}
DEPRECATED_COMPANY_ALIASES = {
    "深度求索 (DeepSeek)": "DeepSeek (深度求索)",
    "字节跳动": "字节跳动 / 火山引擎",
    "字节跳动 (火山引擎)": "字节跳动 / 火山引擎",
    "字节跳动 (ByteDance)": "字节跳动 / 火山引擎",
    "智谱 AI (Zhipu AI)": "智谱 AI / 清华大学",
    "智谱 AI (Z.ai)": "智谱 AI / 清华大学",
    "智谱 AI / 清华大学 KEG": "智谱 AI / 清华大学",
    "阿里巴巴 (Qwen)": "阿里巴巴 (Alibaba)",
    "阿里巴巴 / 阿里云": "阿里巴巴 (Alibaba)",
    "Google": "Google DeepMind",
    "Google AI": "Google DeepMind",
    "DeepMind": "Google DeepMind",
    "谷歌 (Google)": "Google DeepMind",
    "Meta": "Meta AI",
    "Meta Superintelligence Labs": "Meta AI",
    "百度": "百度 (Baidu)",
    "腾讯": "腾讯 (Tencent)",
    "Microsoft Research": "微软研究院 (Microsoft Research)",
    "微软 (Microsoft)": "微软研究院 (Microsoft Research)",
    "Amazon (AWS)": "Amazon AWS",
    "Allen Institute for AI (AI2)": "Allen AI (AI2)",
    "Cohere For AI": "Cohere",
}
REQUIRED = [
    "id", "date", "name", "company", "country", "countryGroup", "license", "licenseType",
    "entryType", "category", "parameters", "contextWindow", "highlight", "keyTech", "era",
]
DATE_RE = re.compile(r"^\d{4}-(0[1-9]|1[0-2])$")
ID_RE = re.compile(r"^[a-z0-9-]+$")
CHINESE_NUM_MAP = {1: "一", 2: "二", 3: "三", 4: "四", 5: "五", 6: "六", 7: "七", 8: "八", 9: "九", 10: "十"}


def load_json(path: str):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def validate_timeline(rows: list, baseline: dict, errors: list, strict_warnings: list, legacy_warnings: list) -> None:
    seen_ids = set()
    previous_date = ""
    miss_base = set(baseline.get("missing_source_2025_plus", []))
    wiki_base = set(baseline.get("wikipedia_source_2025_plus", []))

    for row in rows:
        rid = row.get("id", "<no-id>")

        for field in REQUIRED:
            if field not in row or (isinstance(row[field], str) and not row[field].strip()):
                errors.append(f"{rid}: 缺少或空字段 {field}")

        if not ID_RE.match(rid):
            errors.append(f"{rid}: id 必须仅包含小写英文、数字和连字符 (^[a-z0-9-]+$)")
        if rid in seen_ids:
            errors.append(f"{rid}: id 重复")
        seen_ids.add(rid)

        date = row.get("date", "")
        if not DATE_RE.match(date):
            errors.append(f"{rid}: 日期格式应为 YYYY-MM，实际为 {date!r}")
        elif date < previous_date:
            errors.append(f"{rid}: 时间线顺序错误（{date} 在 {previous_date} 之前）")
        previous_date = max(previous_date, date)

        if row.get("licenseType") not in LICENSE_TYPES:
            errors.append(f"{rid}: licenseType 必须属于 {sorted(LICENSE_TYPES)}")
        if row.get("entryType") not in ENTRY_TYPES:
            errors.append(f"{rid}: entryType 必须属于 {sorted(ENTRY_TYPES)}")
        if row.get("countryGroup") not in COUNTRY_GROUPS:
            errors.append(f"{rid}: countryGroup 必须属于 {sorted(COUNTRY_GROUPS)}")
        if row.get("category") not in CATEGORIES:
            errors.append(f"{rid}: 分类 {row.get('category')!r} 不在白名单内")
        if row.get("era") not in ERAS:
            errors.append(f"{rid}: era {row.get('era')!r} 不在规范阶段白名单内")

        company = row.get("company", "")
        if company in DEPRECATED_COMPANY_ALIASES:
            errors.append(f"{rid}: 机构名 {company!r} 为旧别名，请统一为 {DEPRECATED_COMPANY_ALIASES[company]!r}")

        etype = row.get("entryType")
        param = str(row.get("parameters", ""))
        if param in ("—", "未知", ""):
            errors.append(f"{rid}: parameters 不应为 {param!r}，模型写 '未公开'、非模型写 'N/A'")
        elif etype == "model" and "N/A" in param:
            errors.append(f"{rid}: 模型条目 parameters 不应使用 'N/A'（请写真实参数或 '未公开'）")

        ctx = str(row.get("contextWindow", ""))
        if ctx in ("—", ""):
            errors.append(f"{rid}: contextWindow 不应为 {ctx!r}，请填真实数值、模态或 'N/A'")
        elif etype == "model" and "N/A" in ctx and row.get("category") not in NON_TEXT_CATEGORIES:
            errors.append(f"{rid}: 文本/推理模型 contextWindow 为 'N/A'，请补真实数值或 '未公开'")

        highlight = str(row.get("highlight", ""))
        if not (30 <= len(highlight) <= 160):
            errors.append(f"{rid}: highlight 长度应为 30–160 字，实际 {len(highlight)} 字")

        key_tech = row.get("keyTech")
        if not isinstance(key_tech, list) or not (3 <= len(key_tech) <= 6) or any(not str(t).strip() for t in key_tech):
            errors.append(f"{rid}: keyTech 应为 3–6 个非空字符串")
        elif len(set(key_tech)) != len(key_tech):
            errors.append(f"{rid}: keyTech 存在重复标签")

        doc_link = row.get("docLink")
        if doc_link and not os.path.exists(os.path.join(ROOT, doc_link.replace("/", os.sep))):
            errors.append(f"{rid}: docLink 指向不存在的文件 {doc_link}")

        source = row.get("source")
        if source:
            parsed = urlparse(source)
            if parsed.scheme not in ("http", "https") or not parsed.netloc:
                errors.append(f"{rid}: source 不是合法的 http(s) 链接 {source!r}")
            elif date >= "2025-01" and "wikipedia.org" in parsed.netloc:
                msg = f"{rid}: source 为维基百科，2025 年后的条目建议换成官方公告或论文（一手来源）"
                (legacy_warnings if rid in wiki_base else strict_warnings).append(msg)
        elif date >= "2025-01":
            msg = f"{rid}: 2025 年之后的条目缺少 source（官方公告或论文）"
            (legacy_warnings if rid in miss_base else strict_warnings).append(msg)


def validate_company_profiles(profiles: list, errors: list) -> None:
    seen_pids = set()
    valid_countries = {"US", "CN", "EU", "other"}
    for p in profiles:
        pid = p.get("id", "<no-id>")
        if pid in seen_pids:
            errors.append(f"company-profiles: id 重复 {pid}")
        seen_pids.add(pid)
        for req in ("id", "name", "chineseName", "country", "flagshipModels"):
            if not p.get(req):
                errors.append(f"company-profiles {pid}: 缺少字段 {req}")
        if p.get("country") not in valid_countries:
            errors.append(f"company-profiles {pid}: country 必须属于 {sorted(valid_countries)}")
        arc = p.get("evolutionArc")
        if arc is not None:
            if not isinstance(arc, dict):
                errors.append(f"company-profiles {pid}: evolutionArc 应为对象")
            else:
                for k in ("essence", "origin", "pivot", "now"):
                    if not isinstance(arc.get(k), str) or not arc[k].strip():
                        errors.append(f"company-profiles {pid}: evolutionArc 缺少非空字段 {k}")


def validate_snapshots(snaps: list, errors: list) -> None:
    seen_sids = set()
    valid_statuses = {"pending", "confirmed", "reversed", "partial"}
    for s in snaps:
        sid = s.get("id", "<no-id>")
        if sid in seen_sids:
            errors.append(f"snapshots: id 重复 {sid}")
        seen_sids.add(sid)
        if not DATE_RE.match(s.get("capturedAt", "")):
            errors.append(f"snapshots {sid}: capturedAt 格式应为 YYYY-MM")
        if s.get("status") not in valid_statuses:
            errors.append(f"snapshots {sid}: status 必须属于 {sorted(valid_statuses)}")
        for req in ("id", "capturedAt", "topic", "originalView", "statusLabel", "retrospective"):
            if not s.get(req):
                errors.append(f"snapshots {sid}: 缺少字段 {req}")


def check_snapshots_append_only(snaps: list, base_ref: str | None, errors: list) -> None:
    candidates = [base_ref] if base_ref else ["origin/main", "HEAD"]
    raw_base = None
    used_ref = None
    for ref in candidates:
        res = subprocess.run(
            ["git", "show", f"{ref}:data/snapshots.json"],
            cwd=ROOT, capture_output=True, text=True, encoding="utf-8",
        )
        if res.returncode == 0 and res.stdout.strip():
            raw_base = res.stdout
            used_ref = ref
            break
    if raw_base is None:
        return

    old_snaps = json.loads(raw_base)
    by_id = {s["id"]: s for s in snaps if "id" in s}
    for old in old_snaps:
        sid = old["id"]
        if sid not in by_id:
            errors.append(f"snapshots Append-Only 违规（对比 {used_ref}）：禁止删除历史记录 {sid}")
            continue
        cur = by_id[sid]
        if cur.get("capturedAt") != old.get("capturedAt"):
            errors.append(f"snapshots Append-Only 违规（对比 {used_ref}）：{sid}.capturedAt 不可修改")
        if cur.get("originalView") != old.get("originalView"):
            errors.append(f"snapshots Append-Only 违规（对比 {used_ref}）：{sid}.originalView 原话不可篡改")


def validate_html_parity(errors: list) -> None:
    html_path = os.path.join(ROOT, "index.html")
    html = open(html_path, encoding="utf-8").read()

    checks = [
        ("cat", CATEGORIES),
        ("country", COUNTRY_GROUPS),
        ("license", LICENSE_TYPES),
    ]
    for group, expected in checks:
        found = set(re.findall(rf'data-filter="{group}"\s+data-val="([^"]+)"', html)) - {"all"}
        if found != expected:
            missing = sorted(expected - found)
            extra = sorted(found - expected)
            errors.append(f"index.html 筛选项 '{group}' 与 validate.py 不一致（缺失={missing}，多余={extra}）")


def validate_markdown_links(errors: list) -> None:
    md_files = ["README.md", "CONTRIBUTING.md", os.path.join("data", "schema.md")]
    docs_dir = os.path.join(ROOT, "docs")
    md_files.extend(os.path.join("docs", f) for f in sorted(os.listdir(docs_dir)) if f.endswith(".md"))

    link_re = re.compile(r"\[[^\]]+\]\(([^)#]+)(?:#[^)]*)?\)")
    for rel in md_files:
        fp = os.path.join(ROOT, rel)
        if not os.path.exists(fp):
            continue
        text = open(fp, encoding="utf-8").read()
        for target in link_re.findall(text):
            if target.startswith(("http://", "https://", "mailto:")):
                continue
            resolved = os.path.normpath(os.path.join(os.path.dirname(fp), target))
            if not os.path.exists(resolved):
                errors.append(f"{rel}: Markdown 断链 -> {target}")


def validate_doc_counts(tl: list, profiles: list, snaps: list, errors: list) -> None:
    total = len(tl)
    models = sum(1 for r in tl if r.get("entryType") == "model")
    non_models = total - models
    comp_count = len(profiles)
    pending_count = sum(1 for s in snaps if s.get("status") == "pending")

    readme = open(os.path.join(ROOT, "README.md"), encoding="utf-8").read()
    html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    cap_md = open(os.path.join(ROOT, "docs", "11-time-capsule-and-verdicts.md"), encoding="utf-8").read()

    if f"Tracked%20Models-{models}%2B" not in readme or f"Total%20Entries-{total}" not in readme:
        errors.append(f"README.md 顶部徽章统计已过期，应为 {models}+ Models / {total} Entries")
    if f"{models} 个关键模型" not in readme or f"共 {total} 条记录" not in readme:
        errors.append(f"README.md 正文统计与实际数据不一致（应为 {models} 个关键模型 / 共 {total} 条记录）")
    if f"另含 {non_models} 条" not in readme:
        errors.append(f"README.md 非模型条目数不一致（应为 {non_models} 条）")
    if f"{comp_count} 家" not in readme:
        errors.append(f"README.md 机构数量不一致（应为 {comp_count} 家）")

    if f"{total} 条结构化条目" not in html or f"{models} 个模型" not in html:
        errors.append(f"index.html meta 描述计数已过期，应为 {total} 条 / {models} 个模型")

    ch_num = CHINESE_NUM_MAP.get(pending_count, str(pending_count))
    expected_phrase = f"{ch_num}大待验证预言"
    if expected_phrase not in cap_md:
        errors.append(f"docs/11-time-capsule-and-verdicts.md 标题未同步为 '{expected_phrase}'（snapshots pending={pending_count}）")
    if expected_phrase not in readme:
        errors.append(f"README.md 章节索引未同步为 '{expected_phrase}'")


def main() -> int:
    strict = "--strict" in sys.argv
    check_append = "--check-append-only" in sys.argv
    base_ref = None
    if "--base-ref" in sys.argv:
        idx = sys.argv.index("--base-ref")
        if idx + 1 < len(sys.argv):
            base_ref = sys.argv[idx + 1]
            check_append = True

    rows = load_json(JSON_PATH)
    profiles = load_json(PROFILES_PATH) if os.path.exists(PROFILES_PATH) else []
    snaps = load_json(SNAPSHOTS_PATH) if os.path.exists(SNAPSHOTS_PATH) else []
    baseline = load_json(BASELINE_PATH) if os.path.exists(BASELINE_PATH) else {}

    errors, strict_warnings, legacy_warnings = [], [], []
    validate_timeline(rows, baseline, errors, strict_warnings, legacy_warnings)
    if profiles:
        validate_company_profiles(profiles, errors)
    if snaps:
        validate_snapshots(snaps, errors)
        if check_append:
            check_snapshots_append_only(snaps, base_ref, errors)
    validate_html_parity(errors)
    validate_markdown_links(errors)
    validate_doc_counts(rows, profiles, snaps, errors)

    print(
        f"共 {len(rows)} 条记录：error {len(errors)}，"
        f"新增 warning {len(strict_warnings)}，历史来源基线待补 {len(legacy_warnings)}"
    )
    for item in errors:
        print("  [ERROR]", item)
    for item in strict_warnings[:30]:
        print("  [WARN ]", item)
    if len(strict_warnings) > 30:
        print(f"  ... 其余 {len(strict_warnings) - 30} 条新增警告已省略")

    return 1 if errors or (strict and strict_warnings) else 0


if __name__ == "__main__":
    sys.exit(main())
