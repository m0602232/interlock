---
id: join-final-a
kind: check
example: pumpguard
title: Check yourself, part 1
minutes: 8
questions:
  - id: err-level
    lesson: reading
    scene: "Suppose that the sensor sends the text ERR, and no number, when its cable breaks. This is the heart of pumpguard, for the time while the switch is on. The water is 40 cm deep when the cable breaks, and the watering goes on."
    ask: "What does this program do with the pump?"
    read:
      - "`level = 100` stores 100 under the name `level`."
      - "`for text in readings:` repeats the lines below it for each text that the sensor sends."
      - "`level = float(text)` turns the text into a number and stores it. With ERR that fails."
      - "`except ValueError:` says what to do when it fails. `pass` means: do nothing, and go on."
      - "`pump(level >= 15)` runs the pump if `level` is 15 or more. Otherwise it stops the pump."
    code: |
      level = 100
      for text in readings:
          try:
              level = float(text)
          except ValueError:
              pass
          pump(level >= 15)
    options:
      - "It lets it run, even when the tank is empty"
      - "It stops it at the first ERR"
      - "It stops it when the water falls below 15 cm"
    answer: 1
    why: "With ERR, nothing is stored, so `level` stays 40 for ever. The program goes on comparing 40 with 15, and the pump runs dry. An old value that looks alive is more dangerous than an error."
    wrong:
      2: "ERR isn't a number, but the program has a plan for that: do nothing. After that, `level` is still 40."
      3: "The real water falls, but the program no longer hears about it. Which value does `level` have?"
  - id: real-cable
    lesson: verify
    scene: "On a web page you read that the sensor sends ERR when its cable breaks. So you tell an AI agent: \"Stop the pump when the sensor sends ERR.\" The agent does it and shows you four tests, and all of them pass. The first one fails on the old program, as it should. Now you pull out the cable at the real tank, and the pump keeps running."
    ask: "Which explanation fits all of this?"
    lang: table
    code: |
      sensor sends ERR   pump stops
      water at 14 cm     pump stops
      water at 15 cm     pump runs
      water at 40 cm     pump runs
    options:
      - "The real sensor doesn't send ERR"
      - "The repair doesn't work"
      - "The limit of 15 cm is too low"
    answer: 1
    why: "The first test shows that the program stops when it gets ERR. It didn't stop, so it didn't get ERR. With a loose cable, some sensors send 0, or a very large number, or nothing at all. The mistake is in what you told the agent, and only the real cable could show it."
    wrong:
      2: "The first test passes on the new program and fails on the old one. So the repair works, if ERR comes."
      3: "The limit decides what happens at low water. Here the cable was pulled out, and the depth didn't matter."
  - id: on-off
    lesson: brief
    scene: "Your request to an AI agent was: \"Stop the pump below 15 cm. Run it from 15 cm up.\" It does exactly that. But each time the pump stops, the water in the hose runs back into the tank, and the level rises by 2 cm. So the pump starts again, and stops again a few seconds later, over and over."
    ask: "Which sentence must you add to end this?"
    options:
      - "After a stop, it may run again only from 30 cm up"
      - "Stop it below 20 cm already, and run it from 20 cm up"
      - "Measure the water ten times a second, and not once"
    answer: 1
    why: "Now the 2 cm from the hose aren't enough for a new start. Stopping and starting need two different limits. The agent can suggest this, but it learns about the water in the hose only from you."
    wrong:
      2: "Then the same thing happens at 20 cm. It stops at 19, rises to 21 and starts again."
      3: "Then it notices the 2 cm even sooner, and the pump starts and stops faster."
  - id: both-changes
    lesson: github
    scene: "You repaired the fault with the cable on a branch named `cable`, and sent the owners of pumpguard a pull request from it. While you wait for their answer, you build a display that shows litres. You save this on the branch `cable` too, and push it. The owners want the repair today. They don't want the display."
    ask: "What happens if they merge your pull request now?"
    options:
      - "They get the repair and the display"
      - "They get only the repair, because the pull request was opened for it"
      - "Git asks them which of the two they want"
    answer: 1
    why: "A pull request contains everything on its branch, also what you add later. Now they must refuse both, or ask you to take the display out again. One branch for each matter keeps the repair free."
    wrong:
      2: "The title says what it was opened for. The branch says what is in it."
      3: "Git asks only when two changes meet in the same line. Here it joins everything without a question."
  - id: cm-to-mm
    lesson: publish
    scene: "You share your own version of pumpguard, and fifty people use it. Each has a settings file with the line `stop_below = 15`, in cm. In your next release, the program measures in mm. So everyone must change that line to 150, and your release note says so. One user updates without reading the note."
    ask: "What happens at that user's tank?"
    options:
      - "The pump runs until only 1.5 cm are left"
      - "The pump stops at 15 cm, as before"
      - "The program stops with an error message"
    answer: 1
    why: "The program reads 15 and takes it as 15 mm. Nobody gets a message, and the pump may be ruined. Two things help. Raise the first part of the version number, such as from 1.4.2 to 2.0.0, because something that worked stops working. And give the setting a new name, such as `stop_below_mm`. Then an old file causes an error, and not a dry pump."
    wrong:
      2: "The file still says 15, but the program now counts in mm."
      3: "15 is a perfectly good number, so the program has no reason to complain. That's what makes this change dangerous."
---
## Five tasks about one pump

All tasks are about a small program that you haven't seen before. Read how it works first. You can open this page again in every task.

Each answer can be worked out from what you are told. Don't use AI or look back at the lessons. You see the answers at the end.
