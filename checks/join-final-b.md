---
id: join-final-b
kind: check
example: airguard
title: Check yourself, a week later
minutes: 8
questions:
  - id: in-between
    lesson: reading
    scene: "Somebody has rewritten the part of airguard that decides about the motor. It is called once a second. The tank is at 5 bar, the motor is running, and the pressure rises."
    ask: "What does this version do?"
    read:
      - "`def motor(pressure, running):` starts a piece of code named `motor`. `pressure` is the reading, and `running` says whether the motor is running now."
      - "`if pressure < 6:` means: if the pressure is below 6, do the next line."
      - "`return True` ends it with the answer \"motor on\", and `return False` with \"motor off\"."
    code: |
      def motor(pressure, running):
          if pressure < 6:
              return True
          if pressure > 8:
              return False
          return False
    options:
      - "It stops the motor at 6 bar"
      - "It stops the motor above 8 bar"
      - "It never stops the motor"
    answer: 1
    why: "At 6 bar neither condition is true, so the last line decides, and it says off. The motor then starts again just below 6, and stops again at 6. The last line should be `return running`, which leaves the motor as it was. The name `running` is given to this code and never used, and that is a clue."
    wrong:
      2: "That is how airguard should work. Follow 7 bar through the code. Which line gives the answer?"
      3: "Follow 7 bar through the code. It isn't below 6, and it isn't above 8. What comes then?"
  - id: zero-bar
    lesson: verify
    scene: "Two AI agents have looked for faults in airguard. One says: \"If the sensor's cable breaks, the motor never stops.\" The other says that this can't happen. You run the program on your PC, without a compressor, and give it 200 readings of 0 bar. It answers \"motor on\" 200 times."
    ask: "What do you know now for certain?"
    options:
      - "If the sensor sends 0, the motor never stops"
      - "If the cable breaks, the motor never stops"
      - "The second agent is right, since no cable was broken"
    answer: 1
    why: "Your run shows what the program does with 0. It doesn't show what your sensor sends when its cable breaks. It may be 0, or something else. Look in its data sheet, or pull out the cable while the motor has no power, and read the value."
    wrong:
      2: "That is likely, but it has a gap: you don't know yet that a broken cable gives 0."
      3: "The run doesn't support the second agent. It shows that the danger is real as soon as the sensor sends 0."
  - id: rest
    lesson: verify
    kind: line
    lang: words
    scene: "You told an AI agent: \"Count the hours that the motor has run. Don't change when it starts and stops.\" This is its report, and everything in it is true. Then someone uses a lot of air."
    ask: "One line of the report means that the pressure can now fall far below 6 bar. Which one?"
    code: |
      The hours are saved in hours.txt once a minute
      If that file is missing, I start again from 0
      After each stop, the motor now rests for 5 minutes
      I added 4 tests, and all 19 tests pass
      I couldn't try it with a real motor
    answer: 3
    why: "While the motor rests, it doesn't start, however low the pressure is. A rest may be good for the motor, but you had asked for no change there. The tests pass because they check what the agent intended. Only you can compare the report with your request."
    wrong:
      2: "Then the count is wrong, but the motor still starts at the right time."
      5: "That's an honest gap, and something for you to try. It doesn't change what the motor does."
  - id: least-risk
    lesson: publish
    scene: "airguard's releases are numbered by a rule. The first number goes up when something that worked stops working. The second goes up when something new is added. The third goes up when faults are repaired and nothing else changes. You use 2.3.1. It has a fault, and that was repaired in 2.3.2. Today you can download three versions."
    ask: "Which one gives you the repair, with the least risk of other changes?"
    options:
      - "2.3.4"
      - "2.4.0"
      - "3.0.0"
    answer: 1
    why: "From 2.3.1 to 2.3.4, only faults were repaired, and yours is among them. In 2.4.0 something is new, and in 3.0.0 something that you use may no longer work. The rule is called semantic versioning. It is a promise and not a guarantee, so try the new version before you need it."
    wrong:
      2: "It contains the repair too, but also something new."
      3: "It contains the repair too, but something that worked before no longer does. That may be something you use."
  - id: kpa
    lesson: project
    scene: "airguard gets the pressure from a library, which is code written by someone else. Its list of needs says `barsense>=1.2`. That means version 1.2 or any newer one, and the installer takes the newest. Last month, barsense 2.0 came out. It gives the pressure in kPa instead of bar, and 1 bar is 100 kPa. Today you install airguard on a new PC. Your tank is at 5 bar."
    ask: "What does the motor do?"
    options:
      - "It stays off"
      - "It starts"
      - "It runs and never stops"
    answer: 1
    why: "The installer fetches barsense 2.0, which gives 500. airguard compares 500 with 8 and keeps the motor off, until the tank is empty. Nobody changed airguard. It would have helped to write `barsense>=1.2,<2` in the list, and to have a test that notices an impossible pressure."
    wrong:
      2: "It would with version 1.2, because 5 is below 6. Which version does the new PC get?"
      3: "The number is too large, and not too small. At a large number, airguard switches off."
---
## What stayed with you?

A week later, and a new machine. Read how it works first. You can open this page again in every task.

Each answer can be worked out from what you are told. Don't use AI or look back at the lessons. This is the real test of whether the lessons work for you.
