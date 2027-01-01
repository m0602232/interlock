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
    scene: "LinuxCNC reads a machine's settings from its INI file. On an inch machine, MAX_VELOCITY = 4 meant 4 inches per second. You copy the file for a metric machine and change only LINEAR_UNITS, from inch to mm."
    ask: "What about MAX_VELOCITY = 4 now?"
    options: ["It now means 4 mm per second", "It is converted to 101.6 mm per second", "It is ignored until the axis is homed"]
    answer: 1
    why: The numbers aren't converted. Every speed, acceleration and limit must be changed by hand.
  - id: log
    level: 1
    lesson: terminal
    scene: "You wrote coolant.hal to switch a coolant pump. LinuxCNC won't start and prints: coolant.hal:12: Pin 'not.0.input' does not exist. These are lines 10 to 13 of the file."
    ask: "What is the likely cause?"
    code: |
      loadrt not
      addf not.0 servo-thread
      net tank-empty not.0.input
      net tank-ok    not.0.out
    options: ["The pin's name is misspelled in line 12", "The not component isn't installed", "Line 12 runs before the thread has started"]
    answer: 1
    why: "Line 10 loaded the part called not, and nothing complained. But that part has no pin with this name. It is called not.0.in."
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
    scene: "These lines of a HAL file decide whether a coolant pump runs. Other lines set tank-empty and pump-request. Since the start, pump-request has been TRUE and tank-empty has been FALSE."
    ask: "What is pump-run?"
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
    scene: "A machine has two warning signals, overheat and low-pressure. Each is TRUE while its problem is present. In HAL, or2 joins them into one alarm. There were too many false alarms, so an AI replaced or2 with and2."
    ask: "What happens now?"
    options: ["Only both problems at once give an alarm", "The first problem is ignored, and the second gives an alarm", "An alarm is given when neither problem is present"]
    answer: 1
    why: The false alarms go away, and so do most of the real ones.
  - id: second-gate
    level: 3
    lesson: hal
    scene: "These HAL lines decide whether a spindle may turn. All the lines for the two gates are shown. Only the three inputs, door-closed, start-request and lube-ok, are set elsewhere. All three are TRUE."
    ask: "What is spindle-permit?"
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
    scene: "On a milling machine, the spindle turns whenever its permit signal is TRUE. The permit is door-closed AND start-request. While start-request stays TRUE, someone opens the door and closes it again."
    ask: "What is the problem?"
    options: ["The spindle can restart when the door closes", "The spindle keeps turning while the door is open", "The permit stays FALSE until HAL is reloaded"]
    answer: 1
    why: The circuit has no memory. It should need a new, deliberate start.
  - id: inverted
    level: 3
    lesson: hal
    kind: line
    scene: "These HAL lines switch a coolant pump. It must run only on request, and only when the tank is NOT empty."
    ask: "Tap the line that makes it do the opposite for the tank."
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
