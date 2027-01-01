---
id: linuxcnc-start
kind: check
adaptive: true
title: Your starting point
minutes: 4
questions:
  - id: units
    level: 1
    lesson: config
    ask: An inch machine's INI file is copied for a metric machine, and only LINEAR_UNITS is changed. What about MAX_VELOCITY = 4?
    options: ["It now means 4 mm per second", "It is converted to 101.6 mm per second", "It is ignored until the axis is homed"]
    answer: 1
    why: The numbers aren't converted. Every speed, acceleration and limit must be changed by hand.
  - id: log
    level: 1
    lesson: terminal
    ask: "LinuxCNC prints: coolant.hal:12: Pin 'not.0.input' does not exist. What is the likely cause?"
    options: ["The pin's name is misspelled in line 12", "The not component isn't installed", "Line 12 runs before the thread has started"]
    answer: 1
    why: The component was found, but it has no pin of that name. It is called not.0.in.
  - id: window
    level: 1
    lesson: running
    ask: The LinuxCNC window freezes during a cut. What do you know about the motion?
    options: ["Nothing, it may well continue", "It has stopped, since the window controls it", "It stops at the end of the current line"]
    answer: 1
    why: The window and the motion control are separate processes. Use the physical emergency stop.
  - id: pump
    level: 2
    lesson: hal
    ask: A pump is requested, and tank-empty is FALSE. What is pump-run?
    code: |
      loadrt not
      loadrt and2
      addf not.0 slow
      addf and2.0 slow
      net tank-empty   not.0.in
      net tank-ok      not.0.out and2.0.in0
      net pump-request and2.0.in1
      net pump-run     and2.0.out
    options: ["TRUE", "FALSE", "FALSE until tank-empty has changed once"]
    answer: 1
    why: not turns FALSE into TRUE, and the request is TRUE, so and2 gives TRUE.
  - id: false-alarms
    level: 2
    lesson: hal
    ask: An alarm joins overheat and low-pressure with or2. Against false alarms, an AI changes it to and2. What happens?
    options: ["Only both problems at once give an alarm", "The first problem is ignored, and the second gives an alarm", "An alarm is given when neither problem is present"]
    answer: 1
    why: The false alarms go away, and so do most of the real ones.
  - id: second-gate
    level: 3
    lesson: hal
    ask: All three inputs are TRUE. What is spindle-permit?
    code: |
      loadrt and2 count=2
      addf and2.0 slow
      net door-closed    and2.0.in0
      net start-request  and2.0.in1
      net door-and-start and2.0.out and2.1.in0
      net lube-ok        and2.1.in1
      net spindle-permit and2.1.out
    options: ["FALSE, and it never changes", "TRUE, one cycle later than usual", "TRUE, as soon as all three are TRUE"]
    answer: 1
    why: There are two gates, but only the first has an addf line. The second is never run.
  - id: reclose
    level: 3
    lesson: hal
    ask: A spindle permit is door-closed AND start-request. Start stays requested while someone opens the door and closes it again. What is the problem?
    options: ["The spindle can restart when the door closes", "The spindle keeps turning while the door is open", "The permit stays FALSE until HAL is reloaded"]
    answer: 1
    why: The circuit has no memory. It should need a new, deliberate start.
  - id: inverted
    level: 3
    lesson: hal
    kind: line
    ask: The pump must run only when the tank is NOT empty. Tap the line that makes it do the opposite.
    code: |
      loadrt and2
      addf and2.0 slow
      net tank-empty   and2.0.in0
      net pump-request and2.0.in1
      net pump-run     and2.0.out
    answer: 3
    why: tank-empty goes straight into the gate, so the pump runs only when the tank is empty. It needs a not component in between.
---
## Four tasks, and they adapt

They get harder when you are right and easier when you aren't. If you already know LinuxCNC well, this takes three minutes, and you can skip the track.
