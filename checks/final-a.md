---
id: final-a
kind: check
title: Check yourself, part 1
minutes: 8
questions:
  - id: pump
    ask: A cooling pump is requested, and the tank is not empty (tank-empty is FALSE). What is pump-run?
    code: |
      loadrt not
      loadrt and2
      addf not.0 slow
      addf and2.0 slow
      net tank-empty   not.0.in
      net tank-ok      not.0.out and2.0.in0
      net pump-request and2.0.in1
      net pump-run     and2.0.out
    options: ["TRUE", "FALSE", "It never changes"]
    answer: 1
    why: The not gate turns tank-empty FALSE into tank-ok TRUE. With the request also TRUE, AND gives TRUE. Both gates have an addf line.
  - id: pump-diff
    ask: An AI "simplifies" that circuit like this. What does the pump do now?
    lang: diff
    code: |
      -loadrt not
      -addf not.0 slow
      -net tank-empty   not.0.in
      -net tank-ok      not.0.out and2.0.in0
      +net tank-empty   and2.0.in0
    options: ["Just the same, with fewer lines", "It runs only when the tank is empty", "It never runs"]
    answer: 2
    why: Without the not gate the meaning is reversed. The pump would run dry, and refuse to run when there is coolant.
  - id: log
    ask: "LinuxCNC prints: coolant.hal:12: Pin 'not.0.input' does not exist. What do you do first?"
    options: ["Look at line 12 and check the pin's name", "Reinstall LinuxCNC", "Delete line 12"]
    answer: 1
    why: The message gives the file, the line and the problem. The pin is called not.0.in.
  - id: before-agent
    ask: You are about to let an AI agent edit your machine's settings. What comes first?
    options: ["Commit the version that works", "Give it administrator rights", "Delete the old settings"]
    answer: 1
    why: Then you can see every change and go back.
  - id: pump-test
    ask: Which test matters most for the pump's protection?
    options: ["Request on, tank full. The pump must run", "Request on, tank empty. The pump must not run", "Request off, tank full. The pump must not run"]
    answer: 2
    why: That is the situation the protection exists for.
---
## New problems, no help

Five questions you haven't seen before. Don't use AI or look back. You see the answers at the end.
