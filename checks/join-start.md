---
id: join-start
kind: check
example: frostguard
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
  - id: needs
    level: 1
    lesson: project
    kind: line
    lang: words
    scene: "A friend wants to run frostguard too. It needs some ready-made code from other people, and the language it is written in, Python, has an installer that can fetch such code. These are frostguard's files."
    ask: "In which file does the installer look up what it must fetch?"
    code: |
      README.md
      LICENSE
      pyproject.toml
      src/frostguard.py
      tests/test_heater.py
    answer: 3
    why: "`pyproject.toml` lists the other code that a Python project needs, in a form that the installer can read. Older projects use `requirements.txt`. A README may say it too, but that is a text for people."
  - id: green-mark
    level: 2
    lesson: project
    scene: "frostguard has two files with tests, which are small checks of the program. `test_settings.py` tests whether the settings are read correctly. `test_heater.py` tests when the heater goes on and off. The lines below are from the file that tells GitHub what to run by itself. Now somebody sends in a change with a bad mistake: the heater goes on above 3 °C instead of below."
    ask: "What does the automatic check show for this change?"
    read:
      - "`on:` says when the check starts. Here it starts for every change that somebody sends in."
      - "`run:` is the command that it runs."
      - "`python -m unittest` runs the tests in the file that is named after it."
    code: |
      on: [push, pull_request]
      run: python -m unittest test_settings.py
    options:
      - "Green, for passed"
      - "Red, because `test_heater.py` fails"
      - "Nothing, until a person starts the tests"
    answer: 1
    why: "Only the tests of the settings run, and they still pass. `test_heater.py` would find the mistake, but nothing starts it. A green mark is worth as much as the tests behind it."
    wrong:
      2: "It would fail if it ran. But the last line starts only the other file."
      3: "The line `on:` starts the check for every change that is sent in."
  - id: same-pr
    level: 1
    lesson: github
    scene: "You repaired a fault in frostguard on a branch named `fix-sensor`. A branch is a separate line of work. From it you sent the owners a pull request, which asks them to take your change in. They answer that one message should be worded better. You reword it, and push this new step to `fix-sensor`."
    ask: "What do the owners see now?"
    options:
      - "The same pull request, with the new step in it"
      - "The old pull request, and a second one for the new step"
      - "The old pull request, until you tell them about the new step"
    answer: 1
    why: "A pull request shows everything that is on its branch. So it grows when the branch grows, and the conversation stays in one place."
    wrong:
      2: "A second one appears only if you open it, and that isn't possible from a branch that already has one open to the same place."
      3: "You don't have to send anything again. The pull request follows the branch."
  - id: same-line
    level: 2
    lesson: github
    scene: "frostguard's settings contain the line `limit = 3`. On your branch you changed it to `limit = 5`. In the meantime, the owners changed the same line in the main version to `limit = 4`. Now your branch is to be merged, which means joined with the main version."
    ask: "Which limit does Git put into the merged file?"
    options:
      - "None, because it stops and asks a person"
      - "5, because your branch is merged last"
      - "4, because the main version counts more"
    answer: 1
    why: "Git joins changes in different places by itself. When two people changed the same line, it can't know which one is right. It marks both versions in the file, and a person decides. This is called a merge conflict."
    wrong:
      2: "Then the owners' change would vanish without anyone noticing. Git is made to prevent that."
      3: "Git doesn't rank people or branches. It only sees two different changes to one line."
  - id: coldest
    level: 1
    lesson: reading
    kind: line
    scene: "In the morning, frostguard should show the coldest temperature of the night. Last night's readings were 4, 2 and 5. It shows 0. This is the part that looks for the coldest one."
    ask: "Which line causes the wrong result?"
    read:
      - "`def coldest(temperatures):` starts a piece of code named `coldest`. It is given the list 4, 2, 5."
      - "`lowest = 0` stores 0 under the name `lowest`."
      - "`for value in temperatures:` repeats the lines below it for each temperature. `value` is 4 the first time, then 2, then 5."
      - "`if value < lowest:` means: if this temperature is lower than `lowest`, do the next line."
      - "`return lowest` gives back the result."
    code: |
      def coldest(temperatures):
          lowest = 0
          for value in temperatures:
              if value < lowest:
                  lowest = value
          return lowest
    answer: 2
    why: "The search begins at 0, and none of the readings is lower than 0. So `lowest` never changes. It works only in nights with frost. Starting with the first reading instead of 0 repairs it."
    wrong:
      4: "The comparison is right: a lower value should win. Try it with 4. Is 4 lower than 0?"
      5: "This line is right, but it never runs. Ask why."
  - id: alarm
    level: 2
    lesson: reading
    scene: "You want an alarm when three readings in a row are too cold. Somebody has written this for you. Tonight's readings are 2, 1, 4, 2, 2 and 1."
    ask: "When does this program print ALARM?"
    read:
      - "`for value in [...]:` repeats the lines below it for each reading. `value` is 2 the first time, then 1, and so on."
      - "`if value < 3:` means: if this reading is below 3, do the next line."
      - "`count = count + 1` makes `count` one larger."
      - "`if count == 3:` means: if `count` is exactly 3, do the next line."
    code: |
      count = 0
      for value in [2, 1, 4, 2, 2, 1]:
          if value < 3:
              count = count + 1
          if count == 3:
              print("ALARM")
    options:
      - "At the fourth reading"
      - "At the sixth reading"
      - "Never"
    answer: 1
    why: "`count` goes 1, 2, then stays 2 at the warm reading, and becomes 3 at the fourth. Nothing sets it back to 0 when it gets warmer. So the program counts all cold readings, and not three in a row."
    wrong:
      2: "That is what you wanted, and not what the code does. Follow `count` through the warm reading, 4. Which line sets it back?"
      3: "Follow `count`: it is 1 after the first reading and 2 after the second. It needs only one more cold reading."
  - id: frost-tonight
    level: 1
    lesson: brief
    scene: "You write to an AI agent: \"Warn me in the evening if it will freeze outside tonight.\" The agent can open and change all of frostguard's files. It knows nothing else about your greenhouse."
    ask: "What is missing, so that the agent can't do this with frostguard as it is?"
    options:
      - "Something that knows the weather outside"
      - "The rule for when it is too cold"
      - "A program that is still running in the evening"
    answer: 1
    why: "frostguard has one sensor, and it is inside. So the agent needs a weather service or a second sensor. It must also choose how the warning reaches you, because frostguard sends no messages. If you don't say what you want, the agent picks something."
    wrong:
      2: "The rule is there: below 3 °C. But it is about the air inside, and now."
      3: "frostguard runs all the time. It gets a reading every minute."
  - id: between
    level: 2
    lesson: brief
    scene: "The heater goes on and off too often. So you write to an AI agent: \"Switch the heater on below 3 °C, and off above 5 °C.\" That evening the temperature falls slowly from 6 °C to 4 °C."
    ask: "What does your request say about the heater at 4 °C?"
    options:
      - "Nothing"
      - "That it must be on"
      - "That it must be off"
    answer: 1
    why: "4 is not below 3, and not above 5. So you said nothing about it, and the agent must decide. A good choice is that the heater stays as it was, here off. An agent often chooses well and tells you so, but only you can say whether it's what you meant."
    wrong:
      2: "It goes on below 3, and 4 isn't below 3."
      3: "That would be sensible, because it was off before. But read your request again: it says \"off above 5\"."
  - id: passes-twice
    level: 1
    lesson: verify
    scene: "When the sensor's cable is loose, frostguard gets an empty reading. It takes that as 0 °C, so the heater stays on all day. An AI agent repairs this and adds a test: \"At 10 °C, the heater is off.\" The test passes on the repaired program. You ask the agent to run it on the old program as well, and it passes there too."
    ask: "What does this test tell you about the repair?"
    options:
      - "Nothing"
      - "That the repair works"
      - "That the old program had no fault"
    answer: 1
    why: "The fault appears when a reading is empty, and this test never uses an empty reading. It gives the same result with and without the repair. A test for a repair must fail on the old program."
    wrong:
      2: "It passed before the repair as well, so the repair can't be the reason."
      3: "The fault is known. The test only looks somewhere else."
  - id: exactly-three
    level: 2
    lesson: verify
    scene: "Somebody changed frostguard and made a small mistake. Now the heater also goes on at exactly 3 °C. The program has four tests: at -5 °C and at 2 °C the heater must be on, and at 4 °C and at 10 °C it must be off."
    ask: "Which test notices the mistake?"
    options:
      - "None of them"
      - "The one at 4 °C"
      - "The one at 2 °C"
    answer: 1
    why: "The old and the new program differ only at exactly 3 °C, and no test uses that value. So all four pass. Mistakes like to sit exactly on a limit. That's why you ask for a test there, and not only for many tests."
    wrong:
      2: "At 4 °C the heater is still off, as it should be."
      3: "At 2 °C the heater must be on, and it is."
  - id: old-commit
    level: 1
    lesson: publish
    scene: "On Monday you put your own version of frostguard on GitHub, where anyone can read it. One file contains your Wi-Fi password. On Tuesday you notice it, delete that line, and send the new version to GitHub. On Wednesday a stranger finds the project for the first time."
    ask: "Can the stranger find the password?"
    options:
      - "Yes, in Monday's version"
      - "No, because Tuesday's version replaced it"
      - "No, unless they had downloaded it before Tuesday"
    answer: 1
    why: "GitHub keeps every version, and anyone can open the old ones. So a password that was public once must be changed. Deleting the line isn't enough."
    wrong:
      2: "The new version is added to the old ones. It doesn't replace them."
      3: "They can open Monday's version today, in the list of changes."
  - id: five-boxes
    level: 2
    lesson: publish
    scene: "frostguard has a licence named GPL. A licence says what others may do with a program. This one says, in short: you may change the program and sell it, but everyone who gets it from you may also have its code, with your changes. You add an alarm to frostguard, and sell five small boxes with the program inside."
    ask: "Who has a right to the code of your alarm?"
    options:
      - "The five buyers"
      - "Everybody, so you must put it on GitHub"
      - "Nobody, because the alarm is your own work"
    answer: 1
    why: "The right belongs to the people who get the program from you, and that's the five buyers. They may pass it on. You don't have to publish it, though many people do, because it's simpler."
    wrong:
      2: "The licence speaks of everyone who gets the program from you. Others can't ask you for it."
      3: "It is your work, but it's built into a GPL program that you pass on. Then the licence covers the whole."
---
## What do you know already?

First come two questions about what you have done so far. After that you meet a small program, and all tasks are about it.

If a task is easy for you, the next one on the same subject is harder. Solve both, and the app puts that lesson aside. If the first tasks are all new to you, it stops early.

Some tasks show a few lines of code. A list explains every part, so you don't need to know the language.

Use no AI, and say so when you guess. If you don't understand a task, choose "Not sure". A lucky guess would only hide a lesson that you need.
