---
id: join-final-b
kind: check
title: Check yourself, a week later
minutes: 8
questions:
  - id: door
    lesson: reading
    ask: The door sensor gives "open", "closed", or nothing if its cable breaks. What is wrong with this?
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
    scene: "Your program reads a sensor over the network. When the sensor doesn't answer, this function prints a message, waits, and tries again. You asked an agent only for clearer messages."
    ask: "Tap the line you would question."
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
    scene: "Your program crashed whenever a reading was missing. You saw it yourself. An agent wrote a fix and a test for it, and the test passes. You take the fix out and check that its lines are gone. The test still passes."
    ask: "What have you learned?"
    options: ["The test doesn't test the fix", "The fix wasn't needed in the first place", "The fix wasn't taken out properly"]
    answer: 1
    why: "The crash was real, but this test can't see it. Write one that fails without the fix."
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
