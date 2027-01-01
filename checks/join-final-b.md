---
id: join-final-b
kind: check
title: Check yourself, a week later
minutes: 8
questions:
  - id: door
    lesson: reading
    ask: "What is wrong with it?"
    read:
      - "`def may_start(door):` starts a piece of code named `may_start`. `door` is what the sensor sent."
      - "`if door == \"open\":` means: if the sensor sent \"open\", do the next line."
      - "`return False` ends it with the answer no, and `return True` with the answer yes."
    scene: "A machine may start only when its door is closed. The door sensor sends \"open\" or \"closed\". If its cable breaks, it sends nothing. This code decides whether the machine may start."
    code: |
      def may_start(door):
          if door == "open":
              return False
          return True
    options:
      - "With a broken cable, the machine may start"
      - "With an open door, the machine may still start"
      - "With a closed door, the machine can't start"
    answer: 1
    why: Everything except "open" is allowed, and that includes silence. Ask for "closed" instead, and refuse all else.
  - id: retries
    lesson: verify
    kind: line
    scene: "Your program reads a sensor over the network. When the sensor doesn't answer, this part prints a message, waits, and tries again. The messages were hard to understand, so you asked an AI agent for clearer ones, and nothing else. This is its change. Lines with a minus were removed, and lines with a plus are new."
    ask: "Tap the line you would question."
    read:
      - "`print(...)` shows a message on the screen."
      - "`wait(seconds=30)` waits for 30 seconds."
      - "`try_again(address)` asks the sensor once more."
    lang: diff
    code: |2
       def connect(address):
      -    print("error")
      +    print("No answer from", address)
      -    wait(seconds=30)
      +    wait(seconds=1)
           return try_again(address)
    answer: [4, 5]
    why: The message is what you asked for. The shorter wait is another matter, and could flood a device that is already in trouble.
  - id: passes-anyway
    lesson: verify
    scene: "Your program crashed whenever a temperature was missing. You saw it happen. An AI agent repaired it and wrote a test for that case, and the test passes. To be sure, you take the repair out again, and check that its lines are gone. The test still passes."
    ask: "What have you learned?"
    options:
      - "The test doesn't test the repair"
      - "The repair wasn't needed in the first place"
      - "The repair wasn't taken out properly"
    answer: 1
    why: "The crash was real, but this test can't see it. Write one that fails without the repair."
  - id: breaking
    lesson: publish
    scene: "People open their measurement files with your tool. The next version can't open the old file format any more. Your tool is at version 3.1.4 and uses semantic versioning."
    ask: "What is the next version number?"
    options: ["4.0.0", "3.2.0", "3.1.5"]
    answer: 1
    why: Someone's files stop working, so the first number goes up.
  - id: dormant
    lesson: project
    scene: "Your program must work for years, and it needs a library, code written by someone else, to talk to a sensor. You couldn't repair that library yourself. You find three on GitHub, where stars show how many people like a project."
    ask: "Which would you rather depend on?"
    options:
      - "300 stars, last problem report answered a week ago"
      - "12,000 stars, last change three years ago, 400 open reports"
      - "40 stars, brand new, written by an AI over a weekend"
    answer: 1
    why: You will need someone to be there. Popularity in the past doesn't fix tomorrow's problem.
---
## What stayed with you?

Five new tasks, a week later. Don't use AI or look back. This is the real test of whether the lessons work for you.
