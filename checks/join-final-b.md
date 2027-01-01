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
  - id: nine-faults
    lesson: verify
    scene: "You want to publish a small program. Before that, you ask an AI agent to look for faults, and it lists nine. Some sound serious, but you can't judge them from the code."
    ask: "What do you ask for next?"
    options:
      - "An example for each one that makes it happen"
      - "A repair for all nine, to be on the safe side"
      - "A mark from 1 to 10 for how serious each one is"
    answer: 1
    why: "A fault that can be shown is real, and you see for yourself whether it matters to you. What can't be shown may still be true, but it can wait. Nine repairs at once would be a large change that you can't follow."
  - id: over-the-line
    lesson: verify
    scene: "Other people use your program, each with their own settings file. You tell an AI agent to add a feature, and you write: \"Don't change the format of the settings file.\" It reports: \"Done, all tests pass. I had to rename one setting to make this work.\""
    ask: "What do you do?"
    options:
      - "Ask for a way that keeps the old name"
      - "Accept it, because the tests pass and the agent told you"
      - "Accept it, and mention the new name in the release note"
    answer: 1
    why: "The limit was there because other people's files would stop working, and the tests don't know those people. The agent was open about it, so the rest of its work may be fine. A note doesn't help the people who never read it. Repeat the limit and give the reason."
  - id: breaking
    lesson: publish
    scene: "People open their measurement files with your tool. The next version can't open the old file format any more. Your tool is at version 3.1.4."
    ask: "What is the next version number?"
    options: ["4.0.0", "3.2.0", "3.1.5"]
    answer: 1
    why: Someone's files stop working, so the first number goes up.
  - id: dormant
    lesson: project
    scene: "Your program must work for years, and it needs a library, code written by someone else, to talk to a sensor. You couldn't repair that library yourself. You find three on GitHub, where stars show how many people like a project."
    ask: "Which would you rather depend on?"
    options:
      - "300 stars, 60 open reports, the last answer a week ago"
      - "12,000 stars, 3 open reports, the last change three years ago"
      - "900 stars, no open reports, published last weekend"
    answer: 1
    why: You will need someone to be there. Open reports are normal in a project that people use. Stars show what was popular, and not who still answers.
---
## What stayed with you?

Five new tasks, a week later. Don't use AI or look back. This is the real test of whether the lessons work for you.
