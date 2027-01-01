"""Run with: python -m unittest"""
import unittest

from tempwatch import check, to_number


class TestTempwatch(unittest.TestCase):
    def test_hot(self):
        self.assertEqual(check(47.2, 45), "TOO HOT")

    def test_normal(self):
        self.assertEqual(check(38.5, 45), "OK")

    def test_exactly_at_limit(self):
        self.assertEqual(check(45, 45), "OK")

    def test_reads_a_number(self):
        self.assertEqual(to_number("38.5"), 38.5)


if __name__ == "__main__":
    unittest.main()
