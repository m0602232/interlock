---
id: join-final-a
kind: check
title: Check yourself, part 1
minutes: 8
questions:
  - id: last-value
    ask: This should use the last good reading when the sensor fails for a moment. The sensor breaks for good. What happens?
    code: |
      last = 21.0
      for text in readings:
          try:
              last = float(text)
          except ValueError:
              pass
          show(last)
    options: ["It shows the last good value for ever", "It shows 21.0 from then on", "It stops with an error"]
    answer: 1
    why: The plan B is to do nothing, so the old value stays. It looks alive, and that is the danger. It should also show how old the value is.
  - id: pump-diff
    kind: line
    ask: You asked for a longer pause between pump runs. Tap the line you would question.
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
    ask: Which request could an agent finish, and prove that it's finished?
    options: ["Stop the pump within a second when the tank is empty, and add a test", "Make sure that the pump can never be damaged by running dry", "Go through the pump code and fix everything that looks risky"]
    answer: 1
    why: It names one case, one result and a proof. The others have no point at which they are done.
  - id: same-branch
    ask: You want to fix a typo while your other pull request waits for review. What is best?
    options: ["A new branch from main, and a second pull request", "One more commit on the branch that is waiting", "Wait until the first one has been merged"]
    answer: 1
    why: Separate branches keep separate matters apart. A commit on the waiting branch would become part of that review.
  - id: two-agree
    ask: Two AI tools agree that a sensor library has a method called read_all. What do you do?
    options: ["Look in the library's documentation or source", "Use it, since two independent answers agree", "Ask a third one, and go with the majority"]
    answer: 1
    why: They learned from similar texts and can share a mistake. The library itself has the answer.
---
## New problems, no help

Five tasks you haven't seen. Don't use AI or look back. You see the answers at the end.
