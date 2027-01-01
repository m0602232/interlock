---
id: verify
title: Check what the AI did
short: Checking
minutes: 9
can: find the faults in a change that looks finished
yours:
  machine: For anything that moves, add one more step. Simulate it, then run it without motor power, then slowly.
  sensor: Your edge cases are silence, zero, nonsense, and a value that never changes.
  tool: Ask a friend to use it without help. They will find the cases that you and the AI both missed.
questions:
  - id: zero
    ask: The agent says "Missing readings now print NO READING". Which reading does this new code handle wrongly?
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
    ask: The agent adds a test for the fix, and the test passes. How do you find out whether it really tests the fix?
    options:
      - Run it against the old code, where it should fail
      - Run it several times, to see that it always passes
      - Have a second AI read the test and confirm it
    answer: 1
    why: A test that passes with and without the fix says nothing about the fix. Seeing it fail once is the cheapest proof there is.
    card: red-first
  - id: invented
    ask: The agent writes csv.DictReader(file, skip_blank=True) and says that skip_blank is a standard option. What settles it?
    options:
      - Running that line, or reading Python's own documentation
      - Asking the agent whether it is sure about the option
      - Asking a second AI, and trusting it if they both agree
    answer: 1
    why: There is no such option, and Python stops with "unexpected keyword argument". Two AIs can share the same mistake. The program itself can't be talked into anything.
    card: invented
  - id: side-change
    kind: line
    ask: You asked for a TOO COLD warning. Tap the line that you would question first.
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
    ask: The agent says "Done. All 5 tests pass." What do you do before you accept it?
    model: I read the whole diff and look for changes I didn't ask for. I check that the new test fails on the old code. I run the program myself with an empty reading, a zero and a normal value. Then I commit.
    card: done
cards:
  - id: zero
    front: Code should handle a missing number. Which real number do you always test as well?
    back: Zero. Many languages treat it like "nothing".
  - id: red-first
    front: How do you prove that a new test is worth anything?
    back: See it fail on the old code.
  - id: invented
    front: Two AIs agree that an option exists. Is that proof?
    back: No. Run it, or read the official documentation.
  - id: minus-lines
    front: Which lines in a diff deserve the slowest reading?
    back: The removed and changed ones. They had a reason once.
  - id: done
    front: '"All tests pass." What is your next question?'
    back: What don't they test?
sources:
  - https://docs.python.org/3/library/stdtypes.html#truth-value-testing
  - https://docs.python.org/3/library/csv.html
---
## It looks finished

The agent has fixed the unplugged sensor. `to_number` now gives `None`, Python's word for "nothing", and `check` has two new lines.

[[ask:zero]]

## Four checks, in this order

1. **Scope:** did it change only what I asked for?
2. **Run:** does it work when I try it myself?
3. **Edges:** nothing, zero, the exact limit, far too much.
4. **Proof:** is there a test that fails without the change?

It takes ten minutes. AI makes writing fast, so this is now the real work.

:::simpler
You do the same with a part from a new supplier. Is it the part I ordered? Does it fit? Does it hold at the extremes? Can I trust their measuring tool?
:::

## Does the test test anything?

[[ask:red-first]]

## Things that don't exist

[[ask:invented]]

## Beside the real change

[[ask:side-change]]

:::deeper
A second AI session that hasn't seen the first conversation is a useful reviewer. Give it the original request and the diff, and ask for faults, each with an input that shows it. Then try those inputs. It's a way to find suspects, not a verdict.
:::

## Say it yourself

[[ask:own-words]]
