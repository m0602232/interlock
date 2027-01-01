---
id: hal
title: May the spindle start?
short: HAL
loop: 1
minutes: 8
safety: true
can: trace a signal through HAL and catch an unsafe change
yours:
  machine: A door, a coolant level or an air pressure switch can all guard your spindle in this same way.
  sensor: Your sensor's on/off result can feed a gate like this one.
  tool: Your tool can read spindle-permit and show why the spindle won't start.
questions:
  - id: predict
    ask: Start is requested the whole time. The door is open, then closed, then open again. What does spindle-permit do?
    options:
      - FALSE, TRUE, FALSE
      - TRUE, TRUE, TRUE
      - FALSE, TRUE, TRUE
    answer: 1
    why: AND gives TRUE only while both inputs are TRUE. Open the door and the permission goes away at once.
    card: and-or
  - id: or-fix
    ask: You told an AI "The spindle won't start. Fix it." It proposes this and says it now starts correctly. Do you accept?
    options:
      - Yes, it starts now
      - No, it can start with the door open
      - No, or2 is not a real component
    answer: 2
    why: OR needs only one TRUE input, so the start request is enough by itself. The AI removed the complaint by removing the protection.
    wrong:
      1: '"It starts" was tested. "It stays off when it should" was not.'
      3: or2 does exist. Code can be valid and still be wrong.
    card: second-test
  - id: no-addf
    ask: Both inputs are TRUE, but spindle-permit stays FALSE. Nothing reports an error. What does the missing line explain?
    options:
      - The gate is connected, but nothing ever runs it
      - The gate has been deleted
      - The door switch is broken
    answer: 1
    why: loadrt creates the gate and net connects it. Without addf it is never run in the loop, so its output never changes.
    card: addf
  - id: reclose
    ask: Start stays requested. The door opens, and then someone closes it. What happens?
    options:
      - The spindle waits for a new start press
      - Permission returns at once, so the spindle could restart by itself
      - The circuit must be reloaded
    answer: 2
    why: This circuit has no memory. A real design normally needs a deliberate reset or a fresh start command.
    card: restart
  - id: own-words
    kind: explain
    ask: Why is this circuit not an emergency stop, even though it works?
    model: It depends on the computer, the software and the settings all working. A real emergency stop or door guard must cut power even if the computer has crashed.
    card: not-estop
cards:
  - id: and-or
    front: Door closed is FALSE, start request is TRUE. What do AND and OR give?
    back: AND gives FALSE. OR gives TRUE.
  - id: second-test
    front: An AI's fix makes the machine start. What else must you test?
    back: That it still refuses to start when it should.
  - id: addf
    front: A HAL gate is loaded and connected, but its output never changes. What might be missing?
    back: The addf line that runs it in a thread, or the start command.
  - id: restart
    front: A door guard clears as soon as the door closes, with start still requested. What is the danger?
    back: The machine can restart unexpectedly. Require a new, deliberate start.
  - id: not-estop
    front: Why can't a HAL interlock be your emergency stop?
    back: It only works while the computer and software work.
sources:
  - https://github.com/LinuxCNC/linuxcnc/tree/master/docs/src/hal
---
## Two conditions, one permission

A simulated spindle may run only if the door is closed **and** a start is requested. Predict first, without trying anything.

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

From top to bottom: make a loop that runs every millisecond, load an AND gate, run the gate in that loop, connect three wires, start.

:::simpler
`loadrt` puts a part on the bench. `net` connects a wire to it. `addf` tells someone to look at the part a thousand times a second and update its output.
:::

## An AI fixes your problem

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

## A quieter fault

Someone deletes one line from the good circuit:

```diff
-addf and2.0 slow
```

[[circuit:stopped]]

[[ask:no-addf]]

:::deeper
This fault is worth remembering, because nothing complains. You find it by comparing what you **expect** with what you **see**. In LinuxCNC, `show pin and2` shows each pin's value, and `show thread` shows what actually runs.
:::

## Think one step further

[[ask:reclose]]

## Say it yourself

[[ask:own-words]]
