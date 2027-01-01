---
id: tempwatch
title: tempwatch
flow:
  - name: A file with sensor readings
    text: |
      14:00,38.5
      14:05,47.2
  - name: tempwatch compares each one
    text: |
      limit = 45
  - name: What you see on the screen
    text: |
      14:00 OK
      14:05 TOO HOT
---
## What it does

**tempwatch** is a small program that we use as the example. It is written in **Python**, a common programming language. It is shared on **GitHub**, a website where people keep and share projects. Picture a closed metal cabinet that holds the electronics of a machine. The electronics don't like heat.

A temperature sensor in the cabinet adds a line to a file every five minutes: the time, and the temperature in °C. tempwatch reads the file and prints one line for each reading. Above the limit it says TOO HOT. Otherwise it says OK.
