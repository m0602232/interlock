"""Watches the temperature in a workshop and warns when it gets too hot.

Run it with: python tempwatch.py sample.csv
"""
import csv
import sys
import tomllib


def read_settings(path):
    with open(path, "rb") as file:
        return tomllib.load(file)


def to_number(text):
    try:
        return float(text)
    except ValueError:
        return 0.0


def check(temperature, limit):
    if temperature > limit:
        return "TOO HOT"
    return "OK"


def main(readings_path, settings_path="settings.toml"):
    settings = read_settings(settings_path)
    with open(readings_path, newline="") as file:
        for row in csv.DictReader(file):
            temperature = to_number(row["celsius"])
            print(row["time"], check(temperature, settings["limit"]))


if __name__ == "__main__":
    main(sys.argv[1])
