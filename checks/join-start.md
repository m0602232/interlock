---
id: join-start
kind: check
adaptive: true
title: Your starting point
minutes: 5
before:
  - ask: Have you ever sent a change to a shared project, with Git or GitHub?
    options:
      - text: No, or I don't know what that is
        new: [github]
      - text: I have tried it, or used GitHub only for downloads and questions
        new: [github]
      - text: Yes, I make branches and pull requests myself
  - ask: An AI agent is an AI that opens and changes the files on your PC by itself. Has one ever worked for you?
    options:
      - text: No, or I have only used an AI chat
        new: [brief, verify]
      - text: Yes
questions:
  - id: requirements
    level: 1
    lesson: project
    scene: "You found a program on the internet and downloaded its folder. It is written in the language Python. When you start it, it stops and says that a module is missing. A module is a piece of software that it needs, and that you have to install yourself."
    ask: "Which file in the folder most likely lists everything you must install?"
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
    scene: "You are looking at a project on GitHub, a website where people share programs. Its README, the text that introduces it, says: \"Every change is tested automatically.\" You want to see for yourself whether that is true."
    ask: "Where in the project's files do you look?"
    options:
      - "In the folder .github/workflows"
      - "In the folder tests, to see how many tests there are"
      - "In CONTRIBUTING.md, where the rules for changes are"
    answer: 1
    why: "The workflow files say what GitHub starts by itself, and when. A folder full of tests may never be run, and a rule may never be followed. The Actions page shows the latest results."
  - id: split
    level: 1
    lesson: github
    scene: "You repaired a fault in someone else's program on GitHub. You sent them your change as a pull request, which is a request to take it in. Without your noticing, your editor also changed spaces and line breaks in the same files. The owner answers: \"Useful, but please take the formatting changes out.\""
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
    scene: "You use a program that records temperatures. Version 1.4 worked, but version 1.5 sometimes loses one. Between the two versions, its authors saved 60 small changes, called commits. You can go back to any of them, and it takes two minutes to test whether the fault is there."
    ask: "Which one do you test first, to find the change that caused the fault with the least work?"
    options:
      - "The one in the middle"
      - "The newest one, and then backwards"
      - "The one whose description mentions temperatures"
    answer: 1
    why: "If the middle one is good, the fault is in the later half, and if it's bad, in the earlier half. About six tests find it. git bisect does the bookkeeping."
  - id: average
    level: 1
    lesson: reading
    kind: line
    scene: "A small program works out the average of three temperatures: 10, 20 and 30. The right answer is 20, but the program says 10. This is the part that does the sum."
    ask: "Tap the line with the fault."
    read:
      - "`def average(temperatures):` starts a piece of code named `average`. It is given the list 10, 20, 30."
      - "`total = 0` stores 0 under the name `total`."
      - "`for value in temperatures:` repeats the line below it, once for each temperature. This line also creates the name `value`: it is 10 the first time, then 20, then 30."
      - "`len(temperatures)` is how many there are, here 3."
      - "`return` gives back the answer. The sign `/` divides."
    code: |
      def average(temperatures):
          total = 0
          for value in temperatures:
              total = value
          return total / len(temperatures)
    answer: 4
    why: "`total` should grow: 10, then 30, then 60. But this line replaces it each time, so at the end it is only 30. A third of that is 10."
  - id: in-a-row
    level: 2
    lesson: reading
    scene: "A program looks at five temperatures from a machine, one after the other: 40, 50, 52, 41 and 55. While it does that, it keeps a number named `count`. At the end it shows that number on the screen."
    ask: "Which number does it show?"
    read:
      - "`for value in [...]:` repeats the indented lines below it, once for each temperature. `value` is 40 the first time, then 50, and so on."
      - "`if value > 45:` means: if this temperature is above 45, do the next line."
      - "`else:` means: if not, do this line instead."
      - "`print(count)` comes after all five, and shows `count`."
    code: |
      count = 0
      for value in [40, 50, 52, 41, 55]:
          if value > 45:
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
    scene: "An AI agent, an AI that can work on the files on your PC, is building you a small program. It asks whether it may install a package, which is ready-made code from other people. You have never heard of this one. A friend says: \"Allow it, and if it causes trouble, tell the agent to remove it.\""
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
    scene: "You have a file with one temperature for each minute. By mistake, some minutes appear twice, with two different temperatures. You ask an AI agent to \"remove the duplicates\". It does that without a fault, and reports: \"I kept the first of each pair.\" You don't notice that sentence. A week later you find out that you needed the higher one."
    ask: "What would have prevented this most easily?"
    options:
      - "Saying which one to keep"
      - "Asking for more tests"
      - "Using a stronger AI model"
    answer: 1
    why: "The code did exactly what the agent intended, so more tests would have passed too. Your request left a choice open. The agent had to choose, and it even told you. So say what you want, and read what was decided for you."
  - id: new-test
    level: 1
    lesson: verify
    scene: "A program adds up your working hours, but it counts Sundays wrongly. An AI agent repairs it. It also adds a test, a small check that runs by itself, and reports: \"The new test for Sundays passes.\" You want to know whether that test would really notice the old fault."
    ask: "What do you ask the agent to do?"
    options:
      - "Run the new test on the old program"
      - "Run the new test many times, always with the same result"
      - "Add more tests, for the other days of the week"
    answer: 1
    why: "On the old program, the test must fail. If it passes there too, it doesn't notice the fault, and its \"passed\" tells you nothing."
  - id: holidays
    level: 2
    lesson: verify
    kind: line
    lang: words
    scene: "A program switches the heating of a workshop on at 6:00 and off at 16:00. You told an AI agent: \"Keep the heating off on public holidays. Change nothing on working days.\" This is its report, and all of it is true. Tests are small checks of the program that run by themselves."
    ask: "Tap the line that you must talk to the agent about."
    code: |
      It stays off on the 13 holidays in the calendar
      After a holiday it starts at 5:00, as the rooms are cold
      I added tests for a holiday and for a normal Monday
      All 21 tests pass, and the new ones fail on the old program
      I couldn't try it with the real heating
    answer: 2
    why: "The day after a holiday is a working day, and you wanted nothing changed there. The idea may be good, but it's your decision. The last line isn't a mistake. It tells you what is left for you to try."
  - id: old-password
    level: 1
    lesson: publish
    scene: "Yesterday you put a program of your own on GitHub, where anyone can see it. Today you notice that one of its files contains the password of your e-mail account. You delete that line, save the change and send the new version to GitHub."
    ask: "What else must you do about the password?"
    options:
      - "Change it"
      - "Nothing, since the newest version doesn't show it"
      - "Nothing, unless somebody has downloaded the program"
    answer: 1
    why: "GitHub also keeps the older versions, and anyone can look at them. So the password is known. Only a new one helps."
  - id: update-note
    level: 2
    lesson: publish
    scene: "Forty people use a program that you share, and each of them has a file with their own settings. In the next version, one setting gets a new name. Anyone who updates must change that name in their own file first, or the program won't start."
    ask: "What do you owe these people most?"
    options:
      - "A version number and a note that warn them"
      - "An update that installs itself, so that nobody misses it"
      - "The old version taken away, so that nobody uses it by mistake"
    answer: 1
    why: "People update without reading when an update looks small. Many projects raise the first part of the version number, such as from 1.4 to 2.0, when something that worked will stop working. The note says what to do about it."
---
## What do you know already?

Each task is a small story of its own, with made-up programs. You aren't supposed to recognise any of them. Some tasks show a few lines of **Python**, a common programming language. You don't need to know it, because each one comes with a list that explains its parts.

First come two questions about what you have done so far. Your answers may put lessons on your list without a task. Every other lesson has one. If you solve it and are sure, you get a harder one. Two right answers put a lesson aside as "probably known". If the first tasks are all new to you, it stops early.

Use no AI, and say so when you guess. If you don't understand a task, choose "Not sure". That is a useful answer too. A lucky guess would only hide a lesson that you need.
