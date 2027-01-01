---
id: reading
title: Follow code you didn't write
short: Reading code
minutes: 10
example: tempwatch
scene: "The sensor cable has come loose, so a temperature is missing from the file. What does tempwatch do then? You want to find out before it matters, by reading its code."
can: follow a value through code and find where it goes wrong
yours:
  machine: Macros and machine scripts read the same way. Pick one value, such as a tool length, and follow it.
  sensor: Follow one reading from the wire to the alarm. Ask at each step what happens if it never arrives.
  tool: When an AI writes your tool, have it walk you through one value. You will know what you own.
questions:
  - id: trace
    ask: "The sensor cable was loose at 14:10, so nothing comes after the comma in that row. What does check get as the temperature?"
    options:
      - "0.0"
      - "Nothing, because check isn't called for that row"
      - "47.2, the value from the row before"
    answer: 1
    why: "An empty text can't become a number, so to_number gives 0.0. Zero is not above 45, so tempwatch prints OK. It is calm because it has lost its sensor."
    wrong:
      2: "Look at the loop: it does the same for every row, also for this one."
      3: "Nothing in this code remembers the row before. Look at what `except` hands back."
    card: missing
  - id: where
    kind: line
    scene: "This part of tempwatch turns the text from the file into a number. When the cable is loose, the text is empty."
    ask: "Tap the line that hands back a temperature anyway."
    code: |
      def to_number(text):
          try:
              return float(text)
          except ValueError:
              return 0.0
    answer: 5
    why: The except part runs when the conversion fails. Someone wanted to avoid a crash and picked a number. From here on, nobody can tell a lost sensor from a real zero.
    wrong:
      3: "Here plan A is tried. With an empty text it fails, and nothing is handed back from this line."
      4: "This line only says when plan B is used. What does plan B do?"
    card: except
  - id: two-messages
    scene: "Two hot readings come in, one after the other: 47 and then 48. The limit is 45."
    ask: "How many messages do you get?"
    code: |
      def should_warn(temperature, limit,
                      already_warned):
          if temperature <= limit:
              already_warned = False
          elif not already_warned:
              already_warned = True
              return True
          return False
    options:
      - "Two"
      - "One"
      - "None"
    answer: 1
    why: "The names inside a function belong to the function. It changes only its own copy of `already_warned`, and the main program never hears of it. So the main program hands over False again with 48, and you get a second message. Each line looks right. You find this by asking who remembers the value."
    wrong:
      2: "That was the wish. Look at the second call: which value of `already_warned` does the main program hand over?"
      3: "47 is above 45, and nobody has been warned yet. Follow these two facts through the lines."
    card: remembers
  - id: own-words
    kind: explain
    scene: "tempwatch says OK when its sensor cable is loose."
    ask: "Explain why to a friend who has never programmed. Use no programming words."
    model: When nothing comes from the sensor, the program writes down zero degrees instead of "I don't know". Zero is not too hot, so it reports that all is well.
    points:
      - "Nothing comes from the sensor"
      - "The program writes down zero instead"
      - "Zero isn't too hot, so it says that all is well"
    card: missing
cards:
  - id: missing
    front: "A program warns you when a machine gets too hot. Its sensor stops sending. Which two reactions of the program would hide the problem from you?"
    back: "Putting in a normal-looking number, such as 0 or the last value. Or saying nothing at all."
  - id: except
    front: "In code, \"except\" or \"catch\" marks what happens when a step fails. Which question do you ask when you see one?"
    back: What happens to the problem here? Is it handled, passed on or hidden?
  - id: remembers
    front: "A program should send one warning when a machine gets too hot. It sends one at every reading above the limit. What do you look for in the code?"
    back: "Where it remembers that it has already warned, and whether that memory survives until the next reading."
  - id: one-value
    front: You open 400 lines of unknown code. How do you start reading?
    back: Pick one value that matters, and follow it from where it comes in to where it is used.
sources:
  - https://github.com/m0602232/interlock/tree/main/practice/tempwatch
  - https://docs.python.org/3/tutorial/errors.html
---
## Don't read it from top to bottom

An AI agent finds a fault like this in seconds. You learn to read code for another reason: so that you can follow its explanation, ask good questions, and decide what should happen instead.

Pick one value that matters and follow it. Below is the heart of tempwatch, slightly shortened. These are its parts:

- `def to_number(text):` is a named job. `text` is what it gets, and `return` hands back the answer.
- `float(text)` turns text into a number. That fails when the text is empty.
- `try` and `except` are a plan A and a plan B. When plan A fails, plan B runs.
- `for row in ...` repeats the lines below it for each row of the file.
- `row["celsius"]` is the temperature in the current row.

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
    value = to_number(row["celsius"])
    print(row["time"], check(value, 45))
```

This is the file, with the time first and the temperature after the comma:

```text
time,celsius
14:00,38.5
14:05,47.2
14:10,
14:15,39.0
```

Follow the reading from 14:10. Look at the list again when you need it.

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

Three small words help in the next task. `elif` means "otherwise, if". `not` turns yes into no. `True` and `False` are the program's yes and no.

## One message, please

A new wish: tempwatch should also send a message to your phone, but only **once** each time the cabinet gets too hot. Someone has written a function for that.

The main program sets `already_warned` to False when it starts. Then it calls the function for every new reading, hands over the temperature, the limit and `already_warned`, and sends a message when the answer is True.

[[ask:two-messages]]

:::simpler
Follow the value through two hot readings, 47 and then 48:

```text
47 comes in
  main program hands over   False
  function changes its copy to True
  answer: True, so a message goes out
48 comes in
  main program hands over   ?
```

What does the main program have at the question mark? It only hands the value over, and nothing in the function gives it back.
:::

:::deeper Two habits for finding such faults
Two habits find this kind of fault quickly. Print the value on both sides of a step and compare. Or ask an AI to make a table with one row per step and one column per value, and check the table against a real run.
:::

## An AI as reading guide

You don't have to follow every value by hand. Open the program's folder in an AI agent, or copy the code into an AI chat, and send this:

```prompt
Walk one value through this code for me: an empty temperature reading.
One line per step: the line of code, and the value after it.
Don't suggest changes. Tell me where you are unsure.
```

## Say it yourself

[[ask:own-words]]
