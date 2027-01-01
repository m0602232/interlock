---
id: interlock
title: Build, break and restore the interlock
short: Interlock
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
    scene: "You deleted the addf line. Now spindle-permit stays FALSE even when both inputs are TRUE."
    ask: "Why does it stay FALSE, and why was there no error?"
    model: The gate exists and is connected, but nothing runs it, so its output never updates. Every remaining line is valid, so there is nothing for LinuxCNC to complain about.
sources:
  - https://github.com/LinuxCNC/linuxcnc/tree/master/docs/src/hal
  - https://git-scm.com/docs
---
## Simulation only

An **interlock** blocks a machine until the conditions are safe. In this mission you build a small one in software: the spindle may run only if the door is closed and a start is requested. Then you break it on purpose, and bring it back with Git.

You need Debian with LinuxCNC, Git and nano. The mission "Start a simulated machine" shows how to install them. Connect no hardware. You need only a Debian terminal, not the LinuxCNC window. Close the simulator if it is open, because only one LinuxCNC can run at a time.

These steps were run on a clean Debian 13 and gave the results described here.

## Make a project

**Git** keeps the history of your files. Each saved point in that history is called a **commit**. First tell Git who you are. If you already did this in this Debian, skip the two commands.

This name and address go into every commit, and everyone can see them if you publish the project later. For this practice you can keep the example address.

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

The config commands print nothing. `git init` should say "Initialized empty Git repository", perhaps with some hints. If `mkdir` says "File exists", you already have that folder. Then use another name in both commands.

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

This is a **HAL** file. HAL is LinuxCNC's way to connect signals, like wiring written as text. Line by line: make a loop named slow that runs a thousand times a second. Load an AND gate. `addf` puts the gate in the loop, so that it is run each time. The three `net` lines connect the signals to the gate. `start` starts the loop. The gate gives TRUE only while both inputs are TRUE.

Now save this version in Git. `git add` chooses the file, and `git commit` saves it with a short message:

```bash
git add interlock.hal
```

```bash
git commit -m "Spindle needs closed door and start request"
```

Git should answer "1 file changed". If it asks who you are, go back one screen.

## Test that it also refuses

`halrun` runs a HAL file without the rest of LinuxCNC. In it, `sets` changes a signal and `gets` shows its value. 1 means TRUE and 0 means FALSE.

```bash
halrun -I interlock.hal
```

After a moment you get a `halcmd:` prompt. If you see an error such as `interlock.hal:4:`, the number is the line with the mistake. Type `exit`, correct the file and try again.

Enter these one at a time, and note what each `gets` shows:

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

Open the file with `nano interlock.hal` and delete the line that starts with `addf`. Save with Ctrl+O and Enter, and leave with Ctrl+X. Now look at your change:

```bash
git diff
```

This is a **diff**: what has changed since the last commit. The `addf` line should have a `-` in front, which means removed. If the view stays open, press Q.

Start the circuit again:

```bash
halrun -I interlock.hal
```

```text
sets start-request 1
sets door-closed 1
gets spindle-permit
show thread
exit
```

The permit should be FALSE. `show thread` shows the loop named slow, but `and2.0` is not in it. If the permit is TRUE, the `addf` line is still in the file.

[[ask:explain-break]]

## Bring it back

`git restore` puts the file back as it was in the last commit. Everything you changed since then is lost. Here that is what you want.

```bash
git restore interlock.hal
```

```bash
git status
```

Git should say that there is nothing to commit. Run the first test once more. You should get FALSE, TRUE, FALSE again.

**Extra:** ask an AI to add a third condition: there must also be enough lubrication. Paste your file into the chat. Your last commit is your safe point. Put the new version in the file and read `git diff`. Then test every case where the permit must be refused. With three inputs there are seven.
