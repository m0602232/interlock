---
id: verify
title: Check what the AI did
short: Checking
minutes: 10
example: tempwatch
scene: "When the sensor cable came loose, tempwatch said OK although the temperature was missing. You asked an AI agent to make it print NO READING instead. The agent says it's done. Your job is to find out whether that's true."
can: find the faults in a change that looks finished
yours:
  machine: For anything that moves, add one more step. Simulate it, then run it without motor power, then slowly.
  sensor: Your edge cases are silence, zero, nonsense, and a value that never changes.
  tool: Ask a friend to use it without help. They will find the cases that you and the AI both missed.
questions:
  - id: zero
    ask: "The limit is 45. For which reading does this new code print the wrong thing?"
    code: |
      def check(temperature, limit):
          if not temperature:
              return "NO READING"
          if temperature > limit:
              return "TOO HOT"
          return "OK"
    options:
      - 0 degrees
      - 5 degrees below zero
      - An empty reading
    answer: 1
    why: In Python, "not" is true for nothing at all, and also for the number 0. So a real 0 is reported as a missing sensor. The right test is "temperature is None".
    wrong:
      2: A negative number counts as something, so it passes the first test and gets OK.
      3: That one works. It's the case that was asked for, which is why the fault beside it is easy to miss.
    card: zero
  - id: red-first
    scene: "The agent repaired the missing reading and added a test for it. The test passes."
    ask: "How do you find out whether the test really checks the repair?"
    options:
      - "Run it against the old code"
      - "Run it several times, to see that it always passes"
      - "Have a second AI read the test and compare it with the repair"
    answer: 1
    why: "Git still has the code from before the repair, and there the test should fail. A test that passes with and without the repair says nothing about it. The first PC mission shows the commands."
    card: red-first
  - id: invented
    scene: "The agent writes csv.DictReader(file, comment=\"#\") and says that comment is a standard option. You have never seen it."
    ask: "What settles it?"
    options:
      - "Running that line"
      - "Asking the agent to check its answer again"
      - "Asking a second AI that knows nothing about the first one"
    answer: 1
    why: "There is no such option, and Python stops with \"unexpected keyword argument\". A well-known library for tables does have it, so the mistake sounds right. Two AIs can share it. Python's own documentation would also settle it."
    card: invented
  - id: side-change
    kind: line
    ask: "Tap the line that changes something you didn't ask for."
    code: |
      -def check(temperature, limit):
      +def check(temperature, limit, cold_limit):
      +    if temperature < cold_limit:
      +        return "TOO COLD"
      -    if temperature > limit:
      +    if temperature >= limit:
               return "TOO HOT"
           return "OK"
    lang: diff
    answer: [5, 6]
    why: The sign changed from > to >=, so exactly 45 now gives a warning. Nobody asked for that. Small changes beside the real one are easy to miss, so read every line with a minus.
    card: minus-lines
  - id: own-words
    kind: explain
    scene: "You asked an agent to make tempwatch print NO READING when a temperature is missing. It says: \"Done. All 5 tests pass.\" One of the five is new."
    ask: "What do you do before you accept it?"
    model: I read the whole diff and look for changes I didn't ask for. I check that the new test fails on the old code. I run the program myself with an empty reading, a zero and a normal value. Then I commit.
    points:
      - "Reading every changed line"
      - "Running the new test on the old code"
      - "Trying unusual readings, such as an empty one and zero"
    card: done
cards:
  - id: zero
    front: Code should handle a missing number. Which real number do you always test as well?
    back: Zero. Many languages treat it like "nothing".
  - id: red-first
    front: "An AI agent repairs a bug and adds a test, which passes. How do you prove that the test is worth anything?"
    back: "Run it on the code from before the repair. There it must fail."
  - id: invented
    front: "Two AIs agree that a Python function has a certain option. Is that proof?"
    back: No. Run it, or read the official documentation.
  - id: minus-lines
    front: "A diff shows what a change adds and removes. Which lines are easy to overlook, and why should you read them slowly?"
    back: "The removed and changed ones. They had a reason once."
  - id: done
    front: "An AI agent says \"All tests pass.\" Why is that not enough?"
    back: "Tests only check the cases that somebody wrote down. Ask what they don't test, and try that yourself."
sources:
  - https://docs.python.org/3/library/stdtypes.html#truth-value-testing
  - https://docs.python.org/3/library/csv.html
---
## It looks finished

In the new version, a missing temperature arrives as `None`, Python's word for "nothing". The part below decides what to print. Its two lines about NO READING are new. Everything else must work as before.

[[ask:zero]]

## Four checks, in this order

1. **Scope:** did it change only what I asked for? Read the **diff**, the list of all changed lines.
2. **Run:** does it work when I try it myself?
3. **Edges:** nothing, zero, the exact limit, far too much.
4. **Proof:** is there a test that fails without the change?

It takes ten minutes. AI makes writing fast, so this is now the real work.

:::simpler
You do the same with a part from a new supplier. Is it the part I ordered? Does it fit? Does it hold at the extremes? Can I trust their measuring tool?
:::

## Does the test test anything?

A **test** is a small piece of code. It runs part of the program with a known input and compares the result with the right answer. If they match, the test passes.

[[ask:red-first]]

## Things that don't exist

Next, you want tempwatch to skip lines that begin with #, because you write notes there. Python has a ready-made reader for such files, called `csv.DictReader`. In the brackets you give it the file, and options if you need them.

[[ask:invented]]

## Beside the real change

Another job for the agent: print TOO COLD below a new limit, `cold_limit`. That is all you asked for. Today, exactly 45 degrees is still OK.

This is the **diff**. A minus marks a line that was removed, and a plus marks a line that was added. To keep it short, the part about NO READING is left out. The rest of the program already hands over `cold_limit` correctly.

[[ask:side-change]]

:::deeper
A second AI session that hasn't seen the first conversation is a useful reviewer. Give it the original request and the diff, and ask for faults, each with an input that shows it. Then try those inputs. It's a way to find suspects, not a verdict.
:::

## Say it yourself

[[ask:own-words]]
