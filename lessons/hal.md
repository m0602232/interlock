---
id: hal
title: May the spindle start?
short: HAL
minutes: 9
can: trace a signal through HAL and catch an unsafe change
yours:
  machine: A door, a coolant level or an air pressure switch can all guard your spindle in this same way.
  sensor: Your sensor's on/off result can feed a gate like this one.
  tool: Your tool can read spindle-permit and show why the spindle won't start.
questions:
  - id: predict
    scene: "Start is requested the whole time. The door is open, then closed, then open again."
    ask: "Which three values does spindle-permit have, in that order?"
    options:
      - FALSE, TRUE, FALSE
      - TRUE, TRUE, TRUE
      - FALSE, TRUE, TRUE
    answer: 1
    why: AND gives TRUE only while both inputs are TRUE. Open the door and the permission goes away at once.
    wrong:
      2: "The start request alone isn't enough. AND needs both."
      3: "Follow the last step: the door is open again. Are both inputs still TRUE?"
    card: and-or
  - id: or-fix
    ask: "You try it, and the spindle starts. Do you keep the change?"
    options:
      - Yes, it starts now
      - No, it can start with the door open
      - No, or2 is not a real component
    answer: 2
    why: "OR needs only one TRUE input, so the start request is enough by itself. The change removed the complaint by removing the protection."
    wrong:
      1: '"It starts" was tested. "It stays off when it should" was not.'
      3: or2 does exist. Code can be valid and still be wrong.
    card: second-test
  - id: no-addf
    ask: "Both inputs are TRUE, but spindle-permit stays FALSE, and there is no error message. Why does it stay FALSE?"
    options:
      - The gate is connected, but nothing ever runs it
      - The gate has been deleted
      - The door switch is broken
    answer: 1
    why: loadrt creates the gate and net connects it. Without addf it is never run in the loop, so its output never changes.
    wrong:
      2: "Then `net` would complain that the pin doesn't exist."
      3: "Both inputs are TRUE, so the switch has done its part."
    card: addf
  - id: reclose
    ask: "The start request stays TRUE the whole time. The door opens, and then someone closes it. What does this circuit do?"
    options:
      - "It waits until start is requested again"
      - "It gives permission at once, so the spindle could restart by itself"
      - "It stays off until the circuit is loaded again"
    answer: 2
    why: This circuit has no memory. A real design normally needs a deliberate reset or a fresh start command.
    wrong:
      1: "It would need to remember that the door was open. Nothing in this circuit remembers anything."
      3: "Nothing switches the circuit off. It works out its answer again and again."
    card: restart
  - id: own-words
    kind: explain
    ask: "The circuit gives the right result in every test. Why may you still not use it as the emergency stop of a real machine?"
    model: It depends on the computer, the software and the settings all working. A real emergency stop or door guard must cut power even if the computer has crashed.
    points:
      - "The circuit works only while the computer works"
      - "An emergency stop must cut the power by itself"
    card: not-estop
cards:
  - id: and-or
    front: "Two signals go into a logic gate. Door closed is FALSE, and start request is TRUE. What is the output of an AND gate, and of an OR gate?"
    back: AND gives FALSE. OR gives TRUE.
  - id: second-test
    front: "A spindle may start only with the door closed. It didn't start, so you used a changed circuit from a forum. Now it starts. What else must you test?"
    back: "That it still refuses to start when it should, for example with the door open."
  - id: addf
    front: "In a LinuxCNC HAL file, a gate is loaded and connected. Its inputs change, but its output never does. There is no error. What might be missing?"
    back: The addf line that runs it in a thread, or the start command.
  - id: restart
    front: "A spindle stops when the door opens. The start request stays on. As soon as the door closes, the spindle is allowed to run again. What is the danger?"
    back: The machine can restart unexpectedly. Require a new, deliberate start.
  - id: not-estop
    front: "A HAL circuit in LinuxCNC blocks the spindle while the door is open. Why can't a circuit like this be your emergency stop?"
    back: "It is software. It works only while the computer, LinuxCNC and the settings all work. A real emergency stop must cut power even if the computer has crashed."
sources:
  - https://github.com/LinuxCNC/linuxcnc/tree/master/docs/src/hal
---
## Two conditions, one permission

LinuxCNC controls CNC machines, and it can check conditions before it lets something run. Here is a simulated spindle with three signals. Each one is TRUE (on) or FALSE (off):

```text
door-closed     TRUE = door closed
start-request   TRUE = start wanted
spindle-permit  TRUE = spindle may run
```

The spindle may run only if the door is closed **and** a start is requested. Predict first, without trying anything.

[[ask:predict]]

Now check it yourself. Tap the two switches and watch the wires. Yellow means TRUE.

[[circuit:and]]

## The same circuit as text

HAL is LinuxCNC's wiring diagram, written as text. **Pins** are the connection points on a part. **Signals** are the named wires between them.

```text
loadrt threads name1=slow period1=1000000
loadrt and2
addf and2.0 slow
net door-closed    and2.0.in0
net start-request  and2.0.in1
net spindle-permit and2.0.out
start
```

From top to bottom: make a loop named slow that runs every millisecond, which is 1000000 nanoseconds. Load an AND gate. Its output is TRUE only while both inputs are TRUE. Run the gate in that loop. Connect three wires. Start the loop.

`and2.0` is the first gate of this type. `in0` and `in1` are its inputs, and `out` is its output.

:::simpler
`loadrt` puts a part on the bench. `net` connects a wire to it. `addf` tells someone to look at the part a thousand times a second and update its output.
:::

## Advice from a forum

Your simulated spindle doesn't start, and you don't know why. On a forum, someone had the same problem. "This solved it for me", they write, and show the change below.

This view is called a **diff**. Lines with `-` are removed, and lines with `+` are added. `or2` is an OR gate. Its output is TRUE when at least one input is TRUE.

```diff
-loadrt and2
-addf and2.0 slow
+loadrt or2
+addf or2.0 slow
-net door-closed    and2.0.in0
-net start-request  and2.0.in1
-net spindle-permit and2.0.out
+net door-closed    or2.0.in0
+net start-request  or2.0.in1
+net spindle-permit or2.0.out
```

Try the changed circuit before you decide. Leave the door open.

[[circuit:or]]

[[ask:or-fix]]

:::deeper
This is a good job for an AI agent. Give it your file and the change, and ask: "What can happen after this change that couldn't happen before?" It will most likely name the open door at once. But you have to ask about safety, and not only whether the spindle starts.
:::

## A quieter fault

Go back to the good circuit with the AND gate. Someone deletes one line from it:

```diff
-addf and2.0 slow
```

This is the circuit without that line. Turn both switches on and watch spindle-permit.

[[circuit:stopped]]

[[ask:no-addf]]

:::deeper
This fault is worth remembering, because nothing complains. You find it by comparing what you **expect** with what you **see**. In LinuxCNC, `show pin and2` shows each pin's value, and `show thread` shows what actually runs.
:::

## Think one step further

Use the good circuit again, with the AND gate and the `addf` line. Think only about what this circuit does, and not about what a real machine should do.

[[ask:reclose]]

## Say it yourself

This circuit is an **interlock**: it blocks the spindle until the conditions are met. But it is made only of software. Think about everything that must be working for it to do its job. Then compare it with the red emergency stop button on a real machine.

[[ask:own-words]]
