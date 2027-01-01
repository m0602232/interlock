---
id: reading
title: Follow code you didn't write
short: Reading code
minutes: 8
can: follow a value through code and find where it goes wrong
yours:
  machine: Macros and machine scripts read the same way. Pick one value, such as a tool length, and follow it.
  sensor: Follow one reading from the wire to the alarm. Ask at each step what happens if it never arrives.
  tool: When an AI writes your tool, follow one value through it before you trust the rest.
questions:
  - id: trace
    ask: The sensor is unplugged at 14:10, so that row ends after the comma. What does the program print for it?
    options:
      - 14:10 OK
      - 14:10 TOO HOT
      - An error message, and then it stops
    answer: 1
    why: An empty text can't become a number, so to_number gives 0.0. Zero is below 45, so the answer is OK. The program is calm because it has lost its sensor.
    card: missing
  - id: where
    kind: line
    ask: Tap the line that turns "no reading" into a temperature.
    code: |
      def to_number(text):
          try:
              return float(text)
          except ValueError:
              return 0.0
    answer: 5
    why: The except part runs when the conversion fails. Someone wanted to avoid a crash and picked a number. From here on, nobody can tell a lost sensor from a real zero.
    card: except
  - id: forgets
    ask: It is meant to warn once each time the workshop overheats. Instead it warns at every reading. Why?
    code: |
      def should_warn(temperature, limit, already_warned):
          if temperature <= limit:
              already_warned = False
          elif not already_warned:
              already_warned = True
              return True
          return False
    options:
      - The new value of already_warned is lost when the function ends
      - The comparison with the limit points the wrong way
      - return True comes before already_warned has been changed
    answer: 1
    why: The names inside a function belong to the function. It changes its own copy, and the program outside never hears of it. Each line looks right, so you only find this by asking who remembers the value.
    card: remembers
  - id: own-words
    kind: explain
    ask: Explain why tempwatch says OK when the sensor is unplugged. Use no programming words.
    model: When nothing comes from the sensor, the program writes down zero degrees instead of "I don't know". Zero is not too hot, so it reports that all is well.
    card: missing
cards:
  - id: missing
    front: A program gets no reading from a sensor. Which two things must it never do?
    back: Invent a normal value, or stay silent about it.
  - id: except
    front: What should you ask when you see "except" or "catch" in code?
    back: What happens to the problem here? Is it handled, passed on or hidden?
  - id: remembers
    front: A program should act once, but it repeats itself. What do you look for?
    back: Where it remembers that it has already acted, and whether that memory survives to the next time.
  - id: one-value
    front: You open 400 lines of unknown code. How do you start reading?
    back: Pick one value that matters, and follow it from where it comes in to where it is used.
sources:
  - https://github.com/m0602232/interlock/tree/main/practice/tempwatch
  - https://docs.python.org/3/tutorial/errors.html
---
## Don't read it from top to bottom

Pick one value that matters and follow it. This is the heart of a small real program, which you will repair in the first PC mission:

```python
def to_number(text):
    try:
        return float(text)
    except ValueError:
        return 0.0

def check(temperature, limit):
    if temperature > limit:
        return "TOO HOT"
    return "OK"

for row in csv.DictReader(file):
    temperature = to_number(row["celsius"])
    print(row["time"], check(temperature, 45))
```

It reads this file:

```text
time,celsius
14:00,38.5
14:05,47.2
14:10,
14:15,39.0
```

Follow the third reading.

[[ask:trace]]

## Find the exact place

[[ask:where]]

:::simpler
`try` means "have a go at this". `except` means "if that fails, do this instead". The whole question is whether the "instead" is sensible.
:::

## Six shapes cover most code

```text
def name(...):  a named job
return x        the job's answer
if / else       a choice
for x in list:  repeat for each item
try / except    a plan B
import name     borrow other code
```

Other languages spell them differently, but the shapes are the same. You don't need to write them from memory. You need to notice when one is in the wrong place.

## Who remembers?

[[ask:forgets]]

:::deeper
Two habits find this kind of fault quickly. Print the value on both sides of a step and compare. Or ask an AI to make a table with one row per step and one column per value, and check the table against a real run.
:::

## An AI as reading guide

```prompt
Walk one value through this code for me: an empty temperature reading.
One line per step: the line of code, and the value after it.
Don't suggest changes. Tell me where you are unsure.
```

## Say it yourself

[[ask:own-words]]
