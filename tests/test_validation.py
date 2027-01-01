import copy
import unittest
from tools import validate, sync_counts, source_report


def sample_snapshot():
    return {
        "id": "sample", "capturedAt": "2026-12", "topic": "假设",
        "originalView": "原始判断", "status": "pending", "statusLabel": "待验证",
        "reviewedAt": None, "retrospective": "尚未裁决",
        "observations": [{
            "id": "sample-2027", "observedAt": "2027-01-01", "effect": "supports",
            "note": "案例不能独立确认趋势", "sources": ["https://example.com/evidence"]
        }]
    }


class Snapshots(unittest.TestCase):
    def test_valid_observation(self):
        errors = []
        validate.validate_snapshots([sample_snapshot()], errors)
        self.assertEqual(errors, [])

    def test_invalid_dates_source_verdict(self):
        row = sample_snapshot()
        row["reviewedAt"] = "2026-11"
        row["observations"][0]["observedAt"] = "2027-02-30"
        row["observations"][0]["sources"] = ["javascript:alert(1)"]
        errors = []
        validate.validate_snapshots([row], errors)
        self.assertEqual(len(errors), 3)
    
    def test_append_only_protects_history_and_topic(self):
        original = [sample_snapshot()]
        updated = copy.deepcopy(original)
        updated[0]["observations"].append({
            "id": "second", "observedAt": "2027-01-02", "effect": "mixed",
            "note": "另一个案例", "sources": ["https://example.com/second"]
        })
        updated[0]["retrospective"] = "更新判断"
        errors = []
        validate.compare_snapshots_append_only(updated, original, "base", errors)
        self.assertEqual(errors, [])
        updated[0]["observations"][0]["note"] = "篡改"
        updated[0]["topic"] = "修改主题"
        validate.compare_snapshots_append_only(updated, original, "base", errors)
        self.assertEqual(len(errors), 2)

    def test_deleting_everything_rejected(self):
        errors = []
        validate.compare_snapshots_append_only([], [sample_snapshot()], "base", errors)
        self.assertEqual(len(errors), 1)


class DateAndCoverage(unittest.TestCase):
    def test_future_eras(self):
        self.assertTrue(validate.valid_era("前沿演进 2027", "2027-01"))
        self.assertTrue(validate.valid_era("前沿演进 2030", "2030-02"))
        self.assertFalse(validate.valid_era("前沿演进 2027", "2028-01"))
        self.assertFalse(validate.valid_era("超级模型与具身 2026", "2027-01"))

    def test_report_not_false_primary_claim(self):
        rows = [
            {"id": "a", "name": "A", "date": "2026-12"},
            {"id": "b", "name": "B", "date": "2027-01", "source": "https://en.wikipedia.org/wiki/Test"},
            {"id": "c", "name": "C", "date": "2027-01", "source": "https://example.com/not-certified"},
        ]
        report = source_report.summarize(rows)
        self.assertEqual(len(report["needs_sources_2025_plus"]), 2)
        self.assertIn("其他链接（待人工核查一手性）", report["coverage_by_year"]["2027"])

    def test_count_sync(self):
        rows = [{"date": "2017-01", "entryType": "architecture"}, {"date": "2027-01", "entryType": "model"}]
        profiles = [{}]
        snaps = [sample_snapshot()]
        md = "Tracked Models: 397+ Tracked%20Models-397%2B Total Entries: 489 Total%20Entries-489 397 个关键模型 另含 92 条 共 489 条记录 39 家机构 八大待验证预言"
        html = "从 2017 年 Transformer 到 2026 年前沿模型 489 条结构化条目（397 个模型）、39 家机构图谱 2017–2026"
        cap = "八大待验证预言"
        new = sync_counts.sync_texts(rows, profiles, snaps, md, html, cap)
        self.assertIn("1 个关键模型", new[0])
        self.assertIn("2 条记录", new[0])
        self.assertIn("2027 年前沿模型", new[1])
        self.assertIn("2017–2027", new[1])
        self.assertEqual(new[2], "一大待验证预言")
        self.assertEqual(sync_counts.sync_texts(rows, profiles, snaps, *new), new)


if __name__ == "__main__":
    unittest.main()
