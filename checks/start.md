---
id: start
kind: check
title: Where do you start?
minutes: 5
questions:
  - id: process
    lesson: running
    ask: A program's window freezes. Could other parts of the same system still be running?
    options: ["No, one window is one program", "Yes, they may be separate processes"]
    answer: 2
    why: Many systems are several processes. The window is only one of them.
  - id: shell
    lesson: terminal
    ask: A terminal says "No such file or directory". What do you try first?
    options: ["Run it again with sudo", "ls, to see what is in this folder", "Reinstall the program"]
    answer: 2
    why: First find out where you are and what is there.
  - id: settings
    lesson: config
    ask: In LinuxCNC, where are a machine's units, speeds and travel limits set?
    options: ["In the INI file", "In the G-code", "In the source code"]
    answer: 1
    why: The INI file describes the machine. G-code describes the job.
  - id: diff
    lesson: git
    ask: "A change shows two lines: -speed = 100 and +speed = 1000. What happened?"
    options: ["100 was added to 1000", "The speed changed from 100 to 1000", "Both values are now in use"]
    answer: 2
    why: The minus line was removed, and the plus line took its place.
  - id: tests-pass
    ask: An AI says "I fixed it, and all tests pass". What is the best next step?
    options: ["Accept it", "Read the change and check what the tests cover", "Ask it whether it is sure"]
    answer: 2
    why: Tests only show what they test. Asking "are you sure?" gives you more words, not more evidence.
  - id: broken-wire
    ask: The wire to a door switch breaks. What should the machine do?
    options: ["Treat the door as open and refuse to run", "Treat the door as closed and carry on", "Use the last known value"]
    answer: 1
    why: When information is lost, choose the safe state.
---
## Six quick questions

This only decides where you start. "Not sure" is a good answer. Lessons about safety are never skipped.
