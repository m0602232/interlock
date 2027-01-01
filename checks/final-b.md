---
id: final-b
kind: check
title: Check yourself, a week later
minutes: 8
questions:
  - id: alarm
    ask: The motor is not too hot, but the air pressure is low. What is machine-ok?
    code: |
      loadrt or2
      loadrt not
      addf or2.0 slow
      addf not.0 slow
      net overheat     or2.0.in0
      net low-pressure or2.0.in1
      net alarm        or2.0.out not.0.in
      net machine-ok   not.0.out
    options: ["TRUE", "FALSE", "It never changes"]
    answer: 2
    why: OR gives alarm TRUE when either problem is present. The not gate turns that into machine-ok FALSE.
  - id: alarm-diff
    ask: There are "too many false alarms". An AI replaces or2 with and2 everywhere. What happens?
    lang: diff
    code: |
      -loadrt or2
      -addf or2.0 slow
      +loadrt and2
      +addf and2.0 slow
    options: ["The alarm comes only when both problems happen at once", "The alarm becomes more sensitive", "Nothing changes"]
    answer: 1
    why: The false alarms stop, and so do most of the real ones. The complaint was removed, not the cause.
  - id: where
    ask: A command says it can't find axis.ini, but you know that the file exists. What do you check first?
    options: ["Which folder I am in", "Whether LinuxCNC is the latest version", "Whether the disk is broken"]
    answer: 1
    why: A file name without a path is looked for only in the current folder.
  - id: undo
    ask: An AI edited a file badly. You haven't committed since. What brings the last commit's version back?
    options: ["git restore with the file name", "git commit", "git log"]
    answer: 1
    why: Restore throws away edits that haven't been committed. Here, that is what you want.
  - id: request
    ask: Which line belongs in a request about this alarm?
    options: ["Make the alarm stop", "The alarm must still come if either problem occurs", "You are a world-class engineer"]
    answer: 2
    why: It is a boundary. It tells the AI what no fix may break, and tells you what to test.
---
## What stayed with you?

Five new questions, a week later. Don't use AI or look back. This is the real test of whether the lessons work for you.
