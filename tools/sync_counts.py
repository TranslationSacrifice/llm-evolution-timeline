# -*- coding: utf-8 -*-
"""同步由 JSON 派生的文档/网页统计。--check 仅检查，不写文件。"""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CHINESE_NUMS = {0: "零", 1: "一", 2: "二", 3: "三", 4: "四", 5: "五", 6: "六", 7: "七", 8: "八", 9: "九", 10: "十"}


def sync_texts(rows, profiles, snaps, readme, html, capsule):
    total = len(rows)
    models = sum(r.get("entryType") == "model" for r in rows)
    others = total - models
    companies = len(profiles)
    pending = sum(s.get("status") == "pending" for s in snaps)
    pending_num = CHINESE_NUMS.get(pending, str(pending))
    dates = [r["date"] for r in rows]
    first_year, last_year = min(dates)[:4], max(dates)[:4]
    plans = [
        (r"Tracked Models: \d+\+", f"Tracked Models: {models}+"),
        (r"Tracked%20Models-\d+%2B", f"Tracked%20Models-{models}%2B"),
        (r"Total Entries: \d+", f"Total Entries: {total}"),
        (r"Total%20Entries-\d+", f"Total%20Entries-{total}"),
        (r"\d+ 个关键模型", f"{models} 个关键模型"),
        (r"另含 \d+ 条", f"另含 {others} 条"),
        (r"共 \d+ 条记录", f"共 {total} 条记录"),
        (r"\d+ 家(?=机构|顶级机构|全球顶尖)", f"{companies} 家"),
        (r"[零一二三四五六七八九十\d]+大待验证预言", f"{pending_num}大待验证预言"),
    ]
    for pattern, repl in plans:
        readme = re.sub(pattern, repl, readme)

    html = re.sub(r"\d+ 条结构化条目", f"{total} 条结构化条目", html)
    html = re.sub(r"\d+ 个模型", f"{models} 个模型", html)
    html = re.sub(r"\d+ 家机构图谱", f"{companies} 家机构图谱", html)
    html = re.sub(r"从 \d{4} 年 Transformer 到 \d{4} 年前沿模型",
                  f"从 {first_year} 年 Transformer 到 {last_year} 年前沿模型", html)
    html = re.sub(r"\b2017–\d{4}\b", f"{first_year}–{last_year}", html)
    capsule = re.sub(r"[零一二三四五六七八九十\d]+大待验证预言",
                     f"{pending_num}大待验证预言", capsule)
    return readme, html, capsule


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="只校验，不修改文本")
    args = parser.parse_args()
    rows, profiles, snaps = (json.loads((ROOT / name).read_text(encoding="utf-8"))
        for name in ("data/timeline.json", "data/company-profiles.json", "data/snapshots.json"))
    paths = [ROOT / name for name in ("README.md", "index.html", "docs/11-time-capsule-and-verdicts.md")]
    before = [p.read_text(encoding="utf-8") for p in paths]
    after = sync_texts(rows, profiles, snaps, *before)
    changed = [p for p, a, b in zip(paths, before, after) if a != b]
    if args.check:
        for p in changed:
            print(f"{p.relative_to(ROOT)} 派生信息未同步，请运行 python tools/sync_counts.py")
        return int(bool(changed))
    for p, a, b in zip(paths, before, after):
        if a != b:
            p.write_text(b, encoding="utf-8")
            print("wrote", p.relative_to(ROOT))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
