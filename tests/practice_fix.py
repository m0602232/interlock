"""Makes the repair from the mission "First fix", so that the mission's commands can be tested.

Run it in practice/tempwatch. Undo it with: git checkout .
"""
from pathlib import Path


def change(name, old, new):
    path = Path(name)
    text = path.read_text(encoding="utf-8")
    assert text.count(old) == 1, f"{name}: can't find {old!r}"
    path.write_text(text.replace(old, new), encoding="utf-8")


change("tempwatch.py", "        return 0.0", "        return None")
change("tempwatch.py", "def check(temperature, limit):\n", 'def check(temperature, limit):\n    if temperature is None:\n        return "NO READING"\n')
change("test_tempwatch.py", '\n\nif __name__', '\n    def test_missing_reading(self):\n        self.assertEqual(check(to_number(""), 45), "NO READING")\n\n\nif __name__')
