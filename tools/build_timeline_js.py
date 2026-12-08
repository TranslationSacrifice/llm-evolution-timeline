# -*- coding: utf-8 -*-
"""把 data/timeline.json 编译成浏览器可直接 <script> 引入的 data/timeline.js。

用法：python tools/build_timeline_js.py [--check]
--check 只校验是否最新（CI 用），不写文件；不一致时退出码 1。
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSON_PATH = os.path.join(ROOT, "data", "timeline.json")
JS_PATH = os.path.join(ROOT, "data", "timeline.js")
SNAP_JSON_PATH = os.path.join(ROOT, "data", "snapshots.json")
SNAP_JS_PATH = os.path.join(ROOT, "data", "snapshots.js")
PROF_JSON_PATH = os.path.join(ROOT, "data", "company-profiles.json")
PROF_JS_PATH = os.path.join(ROOT, "data", "company-profiles.js")
HEADER = "// 由 tools/build_timeline_js.py 自动生成，请勿手工编辑。\n"


def render(json_path: str, var_name: str) -> str:
    rows = json.load(open(json_path, encoding="utf-8"))
    body = json.dumps(rows, ensure_ascii=False, indent=2)
    return HEADER + f"window.{var_name} = " + body + ";\n"


def main() -> int:
    targets = [(JSON_PATH, JS_PATH, "TIMELINE_DATA")]
    if os.path.exists(SNAP_JSON_PATH):
        targets.append((SNAP_JSON_PATH, SNAP_JS_PATH, "TIMELINE_SNAPSHOTS"))
    if os.path.exists(PROF_JSON_PATH):
        targets.append((PROF_JSON_PATH, PROF_JS_PATH, "TIMELINE_COMPANIES"))

    check = "--check" in sys.argv
    if check:
        for jp, jsp, var_name in targets:
            content = render(jp, var_name)
            current = open(jsp, encoding="utf-8").read() if os.path.exists(jsp) else ""
            if current != content:
                print(f"{os.path.relpath(jsp, ROOT)} 与 {os.path.relpath(jp, ROOT)} 不同步，请运行 python tools/build_timeline_js.py")
                return 1
        print("timeline.js、snapshots.js 与 company-profiles.js 均已是最新")
        return 0

    for jp, jsp, var_name in targets:
        content = render(jp, var_name)
        with open(jsp, "w", encoding="utf-8", newline="\n") as f:
            f.write(content)
        print("wrote", os.path.relpath(jsp, ROOT))
    return 0


if __name__ == "__main__":
    sys.exit(main())