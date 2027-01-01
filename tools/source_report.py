# -*- coding: utf-8 -*-
"""只读的来源覆盖报告：链接是否存在不等于来源真实、准确或一手。"""
import argparse
import json
from collections import Counter
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]


def classify(row):
    source = row.get("source")
    if not source:
        return "缺来源"
    try:
        host = urlparse(source).hostname or ""
    except ValueError:
        return "无效 URL"
    if not host or urlparse(source).scheme not in ("http", "https"):
        return "无效 URL"
    if host == "wikipedia.org" or host.endswith(".wikipedia.org"):
        return "Wikipedia"
    return "其他链接（待人工核查一手性）"


def summarize(rows):
    return {
        "total": len(rows),
        "coverage_by_year": {
            year: dict(Counter(classify(row) for row in rows if row["date"][:4] == year))
            for year in sorted({r["date"][:4] for r in rows})
        },
        "needs_sources_2025_plus": [
            {"id": r["id"], "date": r["date"], "name": r["name"], "reason": classify(r)}
            for r in rows if r["date"] >= "2025-01"
            and classify(r) in ("缺来源", "Wikipedia", "无效 URL")
        ],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", action="store_true", help="输出机器可读 JSON")
    args = parser.parse_args()
    rows = json.loads((ROOT / "data/timeline.json").read_text(encoding="utf-8"))
    data = summarize(rows)
    if args.json:
        print(json.dumps(data, ensure_ascii=False, indent=2))
        return
    print(f"总条目：{data['total']}；以下仅为来源链接覆盖，不代表事实验真")
    for year, counts in data["coverage_by_year"].items():
        print(year, " | ".join(f"{k} {v}" for k, v in counts.items()))
    print(f"2025+ 缺来源/Wikipedia/无效 URL：{len(data['needs_sources_2025_plus'])} 条")
    for row in data["needs_sources_2025_plus"]:
        print(row["date"], row["id"], row["reason"])


if __name__ == "__main__":
    main()
