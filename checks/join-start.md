---
id: join-start
kind: check
adaptive: true
title: Your starting point
minutes: 4
questions:
  - id: requirements
    level: 1
    lesson: project
    ask: A Python project won't start, and says that a module is missing. Which of its files most likely lists what you must install?
    options: ["requirements.txt", "CHANGELOG.md", ".gitignore", "LICENSE"]
    answer: 1
    why: requirements.txt or pyproject.toml lists the other software that a Python project needs.
  - id: effect
    level: 1
    lesson: reading
    scene: "A small program measures the temperature in a machine's electronics cabinet. It sends an alarm above a limit, and repeats it while it stays too hot. An AI agent changed its settings file."
    ask: "What does this change do in practice?"
    lang: diff
    code: |2
       [alarm]
      -limit = 45
      +limit = 54
       repeat_minutes = 10
    options: ["The alarm comes at a higher temperature", "The alarm comes nine minutes later", "The alarm now comes at both 45 and 54"]
    answer: 1
    why: "The line with a minus is replaced by the line with a plus. The limit is now 54 degrees. The line about repeating has no sign, so it is unchanged."
  - id: eleven-files
    level: 1
    lesson: brief
    scene: "Your small program warns you when a machine gets too hot. You ask an AI agent to \"improve the alarm\". It changes eleven files."
    ask: "What did your request lack most?"
    options: ["What should be better, and what to leave alone", "Which programming language and version to use", "A list of the files that belong to the project"]
    answer: 1
    why: The agent can look up the language and the files. Only you know what you wanted.
  - id: average
    level: 2
    lesson: reading
    kind: line
    scene: "A program uses this function to work out the average of some temperature readings. For 10, 20 and 30 the answer should be 20, but it is 10."
    ask: "Tap the line with the fault."
    code: |
      def average(readings):
          total = 0
          for r in readings:
              total = r
          return total / len(readings)
    answer: 4
    why: It replaces the total each time instead of adding to it. At the end the total is 30, and a third of that is 10.
  - id: split
    level: 2
    lesson: github
    scene: "You fixed a bug in someone else's project and sent your change as a pull request. Your editor also changed spaces and line breaks in the same files. The maintainer, who decides what goes in, writes: \"Useful, but please take the formatting changes out.\""
    ask: "What do you do?"
    options:
      - "Push another commit to the same branch that takes them out"
      - "Close it, and open a new pull request from the same branch"
      - "Explain that they do no harm, and ask for a merge"
    answer: 1
    why: A pull request follows its branch, so a new commit updates it. A new one from the same branch would contain the same changes.
  - id: weak-test
    level: 2
    lesson: verify
    scene: "In a temperature alarm, check compares a reading with a limit. If the sensor gives no reading, the value is None, Python's word for \"nothing\". You asked an AI agent to handle that case. It says: \"I added a test for missing readings, and all 12 tests pass.\""
    ask: "What does this test show?"
    code: |
      def test_missing_reading():
          result = check(None, limit=45)
          assert result is not None
    options: ["Only that check gives some answer", "That a missing reading raises the alarm", "That a missing reading is safely ignored"]
    answer: 1
    why: The word OK would also pass this test. It never says which answer is right.
  - id: hidden-failure
    level: 3
    lesson: verify
    kind: line
    scene: "Your program sends alarm messages to your phone. When send returns True, the rest of the program takes the message as sent. When the network is down, post raises an error. You asked an agent for three tries, and this is its change."
    ask: "Tap the line that makes a failed message look sent."
    lang: diff
    code: |2
       def send(message):
      -    post(URL, message, timeout=5)
      +    for attempt in range(3):
      +        try:
      +            post(URL, message, timeout=5)
      +            return True
      +        except Exception:
      +            pass
      +    return True
    answer: 9
    why: After three failures it still answers True. The rest of the program believes that the message arrived. Before the change, a failure at least stopped the program.
  - id: licence-mix
    level: 3
    lesson: publish
    scene: "You wrote a small tool and want to publish it under the MIT licence. It contains 40 lines that you copied from someone else's project, which has the licence GPL-3.0."
    ask: "What is the clean way to publish your tool?"
    options:
      - "Change to GPL-3.0, and keep the original notices"
      - "Keep MIT, and name the original author"
      - "Keep MIT, since 40 lines is a small part"
    answer: 1
    why: The GPL asks for the same terms on the combined work. Credit alone, or a small amount, isn't a safe way around that.
  - id: bisect
    level: 3
    lesson: github
    scene: "Version 1.4 of a program works, and 1.5 loses readings. There are 60 commits, or saved changes, between them. You can test any of them for the fault in two minutes."
    ask: "What finds the guilty one with the least work?"
    options:
      - "Test the middle one, and keep halving what is left"
      - "Read the changes from newest to oldest until one looks wrong"
      - "Have an AI pick the likeliest from the commit messages, and undo it"
    answer: 1
    why: Halving needs about six tests, and it gives proof. git bisect does the bookkeeping.
---
## Four tasks, and they adapt

They get harder when you are right and easier when you aren't. Use no AI. "Not sure" is better than a guess, because this decides which lessons you can skip.

None of them needs knowledge of LinuxCNC.
