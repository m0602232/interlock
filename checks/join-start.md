---
id: join-start
kind: check
adaptive: true
title: Your starting point
minutes: 5
before:
  ask: Have you ever sent a change to a shared project, with Git or GitHub?
  options:
    - text: No, or I don't know what that is
      new: [github]
    - text: I have tried it, or used GitHub only for downloads and questions
      new: [github]
    - text: Yes, I make branches and pull requests myself
questions:
  - id: requirements
    level: 1
    lesson: project
    scene: "You downloaded a program written in Python. It won't start, and says that a module is missing."
    ask: "Which of its files most likely lists what you must install?"
    options:
      - "requirements.txt"
      - "CHANGELOG.md"
      - ".gitignore"
      - "LICENSE"
    answer: 1
    why: "requirements.txt or pyproject.toml lists the other software that a Python project needs."
  - id: tested-really
    level: 2
    lesson: project
    scene: "The README of a project on GitHub says: \"Every change is tested automatically.\" You want to see whether that is true."
    ask: "Where do you look?"
    options:
      - "In the folder .github/workflows"
      - "In the folder tests, to see how many tests there are"
      - "In CONTRIBUTING.md, where the rules for changes are"
    answer: 1
    why: "The workflow files say what GitHub starts by itself, and when. A folder full of tests may never be run, and a rule may never be followed. The Actions page shows the latest results."
  - id: split
    level: 1
    lesson: github
    scene: "You fixed a bug in someone else's project and sent your change as a pull request. Your editor also changed spaces and line breaks in the same files. The maintainer, who decides what goes in, writes: \"Useful, but please take the formatting changes out.\""
    ask: "What do you do?"
    options:
      - "Push a new commit to the same branch"
      - "Close it, and open a new pull request from the same branch"
      - "Ask for a merge now, and tidy up in a second pull request"
    answer: 1
    why: "A pull request follows its branch, so a new commit updates it. A new one from the same branch would contain the same changes."
  - id: bisect
    level: 2
    lesson: github
    scene: "Version 1.4 of a program works, and 1.5 loses readings. There are 60 commits, or saved changes, between them. You can test any of them for the fault in two minutes."
    ask: "Where do you begin, to find the guilty one with the least work?"
    options:
      - "With the one in the middle"
      - "With the newest one, and then backwards"
      - "With the one whose message mentions readings"
    answer: 1
    why: "If the middle one is good, the fault is in the later half, and if it's bad, in the earlier half. About six tests find it. git bisect does the bookkeeping."
  - id: average
    level: 1
    lesson: reading
    kind: line
    scene: "A program uses this function to work out the average of some temperature readings. For 10, 20 and 30 the answer should be 20, but it is 10."
    ask: "Tap the line with the fault."
    code: |2
      def average(readings):
          total = 0
          for r in readings:
              total = r
          return total / len(readings)
    answer: 4
    why: "It replaces the total each time instead of adding to it. At the end the total is 30, and a third of that is 10."
  - id: in-a-row
    level: 2
    lesson: reading
    scene: "This code looks at five temperatures, one after the other."
    ask: "What does it print?"
    code: |2
      count = 0
      for t in [40, 50, 52, 41, 55]:
          if t > 45:
              count = count + 1
          else:
              count = 0
      print(count)
    options:
      - "1"
      - "3"
      - "2"
      - "5"
    answer: 1
    why: "Every cool reading sets count back to 0. After 41 it starts again, and only 55 follows. So it counts hot readings in a row, and not all of them."
  - id: unknown-package
    level: 1
    lesson: brief
    scene: "An AI agent is building you a small program. It wants to install a package, which is code written by other people. You have never heard of it. A friend says: \"Allow it, and if it causes trouble, tell the agent to remove it.\""
    ask: "What is wrong with that advice?"
    options:
      - "The package can act while it is being installed"
      - "An agent can install packages, but it can't remove them"
      - "Nothing, as long as it is used only in this project"
    answer: 1
    why: "Installing can already run the package's own code, with your rights on your PC. So look first at who makes it, and whether you need it."
  - id: duplicates
    level: 2
    lesson: brief
    scene: "A file has one temperature for each minute, but some minutes appear twice, with different temperatures. You ask an agent to \"remove the duplicates\". It keeps the first of each pair. You needed the highest. All its tests pass."
    ask: "What was the real mistake?"
    options:
      - "Nobody had decided which one to keep"
      - "The agent should have written more tests"
      - "The task was too difficult for one request"
    answer: 1
    why: "The agent had to choose, and it chose without telling you. Two rows with different temperatures are not plain copies, so the rule was your decision."
  - id: weak-test
    level: 1
    lesson: verify
    scene: "In a temperature alarm, check compares a reading with a limit. If the sensor gives no reading, the value is None, Python's word for \"nothing\". You asked an AI agent to handle that case. It says: \"I added a test for missing readings, and all 12 tests pass.\""
    ask: "What does this test show?"
    code: |2
      def test_missing_reading():
          result = check(None, limit=45)
          assert result is not None
    options:
      - "Only that check gives some answer"
      - "That a missing reading raises the alarm"
      - "That a missing reading is safely ignored"
    answer: 1
    why: "The word OK would also pass this test. It never says which answer is right."
  - id: hidden-failure
    level: 2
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
    why: "After three failures it still answers True. The rest of the program believes that the message arrived. Before the change, a failure at least stopped the program."
  - id: old-password
    level: 1
    lesson: publish
    scene: "You put your program on GitHub yesterday. Today you see that it contains a password. You delete that line and send the new version."
    ask: "What about the password?"
    options:
      - "Change it"
      - "Nothing more, since the newest version doesn't show it"
      - "Nothing more, unless somebody has downloaded the program"
    answer: 1
    why: "The old version is still in the project's history, where anyone can look. Only a new password helps."
  - id: licence-mix
    level: 2
    lesson: publish
    scene: "You wrote a small tool and want to publish it under the MIT licence. It contains 40 lines that you copied from someone else's project, which has the licence GPL-3.0."
    ask: "What is the clean way to publish your tool?"
    options:
      - "Under GPL-3.0"
      - "Under MIT, with the original author named"
      - "Under MIT, since 40 lines is a small part"
    answer: 1
    why: "The GPL asks for the same terms on the combined work, and for the original notices. Credit alone, or a small amount, isn't a safe way around that."
---
## What do you know already?

Your answer to the first question may put a lesson on your list without a task. Every other lesson has one. If you solve it and are sure, you get a harder one. Two right answers put a lesson aside as "probably known". If the first tasks are all new to you, it stops early.

Use no AI, and say so when you guess. A lucky guess would only hide a lesson that you need.
