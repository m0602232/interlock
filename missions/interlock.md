---
id: interlock
title: Build, break and restore the interlock
short: Interlock
loop: 1
minutes: 25
can: build a simulated interlock, break it and restore it with Git
questions:
  - id: three-results
    ask: What did the three gets commands show?
    options:
      - FALSE, TRUE, FALSE
      - TRUE, TRUE, FALSE
      - FALSE, FALSE, FALSE
    answer: 1
    why: No permission with the door open, permission with it closed, and none again when it opens. If you saw something else, compare your file line by line.
  - id: explain-break
    kind: explain
    ask: With the addf line deleted, the permit stays FALSE even when both inputs are TRUE. Why, and why was there no error?
    model: The gate exists and is connected, but nothing runs it, so its output never updates. Every remaining line is valid, so there is nothing for LinuxCNC to complain about.
sources:
  - https://github.com/LinuxCNC/linuxcnc/tree/master/docs/src/hal
  - https://git-scm.com/docs
---
## Simulation only

Connect no hardware. You need only a Debian terminal, not the LinuxCNC window. Close the simulator if it is open, because only one LinuxCNC can run at a time.

These steps were run on a clean Debian 13 and gave the results described here.

## Make a project

Tell Git who you are. This name and address go into every commit, and everyone can see them if you publish the project later. GitHub can give you a private address to use.

```bash
git config --global user.name "Your Name"
```

```bash
git config --global user.email "you@example.com"
```

Then make a folder and start its history:

```bash
mkdir ~/interlock
```

```bash
cd ~/interlock
```

```bash
git init
```

## Write the circuit and save it

Open a new file in the editor:

```bash
nano interlock.hal
```

Type or paste this. Save with Ctrl+O and Enter, then leave with Ctrl+X.

```text
loadrt threads name1=slow period1=1000000
loadrt and2
addf and2.0 slow
net door-closed    and2.0.in0
net start-request  and2.0.in1
net spindle-permit and2.0.out
start
```

Commit it:

```bash
git add interlock.hal
```

```bash
git commit -m "Spindle needs closed door and start request"
```

## Test that it also refuses

```bash
halrun -I interlock.hal
```

You get a `halcmd:` prompt. Enter these one at a time:

```text
sets start-request 1
gets spindle-permit
sets door-closed 1
gets spindle-permit
sets door-closed 0
gets spindle-permit
exit
```

[[ask:three-results]]

## Break it on purpose

Open the file with `nano interlock.hal` and delete the `addf` line. Save, and look at your change:

```bash
git diff
```

Start `halrun` again, set **both** inputs to 1, and read the permit. Enter `show thread` to see what is running, then `exit`.

[[ask:explain-break]]

## Bring it back

```bash
git restore interlock.hal
```

```bash
git status
```

Git should say there is nothing to commit. Run the test once more to be sure.

**Extra:** ask an AI to add a third condition, enough lubrication. Commit first. Then read its diff and test all the cases where the permit must be refused.
