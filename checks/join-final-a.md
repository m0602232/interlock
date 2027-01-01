---
id: join-final-a
kind: check
title: Check yourself, part 1
minutes: 8
questions:
  - id: last-value
    lesson: reading
    scene: "A display on the wall shows the temperature in a workshop. The sensor sends each temperature as text, such as \"23.5\". When the sensor fails, it sends \"ERR\" instead. During a short failure, the display should go on showing the last good temperature. After an hour at about 24 degrees, the sensor breaks for good."
    ask: "What does the display show from then on?"
    read:
      - "`for text in readings:` repeats the indented lines for each text that the sensor sends. `text` is the newest one."
      - "`float(text)` turns the text into a number. With \"ERR\" it fails."
      - "`except ValueError:` says what to do when that fails. `pass` means: do nothing."
      - "`show(last)` puts the number on the display."
    code: |
      last = 21.0
      for text in readings:
          try:
              last = float(text)
          except ValueError:
              pass
          show(last)
    options:
      - "The last good temperature, for ever"
      - "21.0 degrees"
      - "An error message"
    answer: 1
    why: The plan B is to do nothing, so the old value stays. It looks alive, and that is the danger. It should also show how old the value is.
  - id: pump-diff
    lesson: verify
    kind: line
    scene: "A program runs a coolant pump in short bursts, with a pause after each one. These are its settings. You asked an AI agent to make the pause 30 minutes instead of 10, and this is its change. Lines with a minus were removed, and lines with a plus are new."
    ask: "Tap the line you would question."
    read:
      - "`run_seconds` is how long each burst lasts."
      - "`stop_when_dry` says whether the pump stops when its tank is empty. `true` means yes, and `false` means no."
    lang: diff
    code: |2
       [pump]
      -pause_minutes = 10
      +pause_minutes = 30
       run_seconds = 20
      -stop_when_dry = true
      +stop_when_dry = false
    answer: [5, 6]
    why: The pause is what you asked for. The dry-run protection was switched off beside it, and nobody asked for that.
  - id: best-brief
    lesson: brief
    scene: "A program runs a pump that takes water from a tank. You want an AI agent to make it safer."
    ask: "Which request could the agent finish, and prove that it's finished?"
    options:
      - "Stop the pump when the tank is empty"
      - "Make sure that the pump can never be damaged by running dry"
      - "Go through the pump code and fix everything that looks risky"
    answer: 1
    why: "It names one case and one result, so anyone can test it. The others have no point at which they are done."
  - id: same-branch
    lesson: github
    scene: "In someone else's project, your pull request for a new alarm is waiting for review. Now you find a typo in the manual. It has nothing to do with the alarm."
    ask: "What is the best way to fix it?"
    options:
      - "With a second pull request"
      - "With one more commit on the branch that is waiting"
      - "With a comment in the first one, so that they fix it themselves"
    answer: 1
    why: "Separate branches keep separate matters apart. A commit on the waiting branch would become part of that review."
  - id: at-home
    lesson: publish
    scene: "You copy part of a GPL program into the program that controls your own machine. Only you use it, and you don't give it to anyone."
    ask: "What does the GPL ask of you now?"
    options:
      - "Nothing yet"
      - "To name the original author on your website or GitHub page"
      - "To publish your whole program under the GPL"
    answer: 1
    why: "You may use and change GPL programs in private as you like. The duties begin when you pass the program on, and then others must get the code on the same terms."
---
## New problems, no help

Five tasks you haven't seen. Don't use AI or look back. You see the answers at the end.
