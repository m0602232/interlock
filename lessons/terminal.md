---
id: terminal
title: Find your way in a terminal
short: Terminal
minutes: 8
can: move around a Linux system and read its error messages
yours:
  machine: Your machine's settings are text files. Five commands are enough to find and read them.
  sensor: Sensor trouble often shows up first as one line of text in a terminal.
  tool: You will start and test your tool from here long before it has a window.
questions:
  - id: prompt
    ask: "Which folder is Sam's terminal working in?"
    scene: "The line says sam@pc:~/machine$ ls."
    options:
      - "The folder machine, inside Sam's home folder"
      - "A folder named pc"
      - "A folder on a website named machine"
    answer: 1
    why: The part between the colon and the dollar sign is the current folder. The ~ sign means your home folder.
    wrong:
      2: "pc is the name of the computer. It comes after the @ sign."
      3: "Everything in this line is on Sam's own computer."
    card: tilde
  - id: not-found
    ask: "Sam still wants to read the file. What is the most useful next command?"
    options:
      - "sudo cat mill.ini, the same command as administrator"
      - "ls"
      - "A command that reinstalls LinuxCNC"
    answer: 2
    why: The file isn't in this folder under that name. ls shows what is really here. Admin rights can't read a file that doesn't exist.
    wrong:
      1: "The message says that the file isn't there. An administrator can't read it either."
      3: "LinuxCNC isn't involved. The terminal only looked for a file."
    card: no-such-file
  - id: read-error
    ask: "Where should they look for the mistake?"
    options:
      - In line 6 of typo.hal
      - LinuxCNC is not installed properly
      - In a file named output
    answer: 1
    why: The message gives the file, then the line number, then the problem. The pin is called out, not output.
    wrong:
      2: "Then the message wouldn't name a line in your file."
      3: "output is part of a pin's name here, and not a file."
    card: error-parts
  - id: reset-config
    ask: "One of your machine setups no longer works. A forum post suggests the command above to \"reset\" your settings. Do you run it?"
    options:
      - Yes, it fixes the problem
      - No, it deletes every machine setup I have
      - No, the command has a spelling mistake
    answer: 2
    why: rm -rf deletes a folder and everything in it, with no recycle bin. Rename the folder instead, so you can go back.
    wrong:
      1: It does give you a clean start, by destroying all your setups. "It works" and "it is safe" are different questions.
      3: It is spelled correctly. That is why it is dangerous.
    card: rm
  - id: own-words
    kind: explain
    ask: "Someone gives you a command you don't know. What do you find out before you run it?"
    model: "What it changes or deletes, which folder it acts on, whether it needs sudo, and how I would undo it. An AI can explain all of that, if I ask before I run it."
    points:
      - "What it changes or deletes"
      - "Where it acts"
      - "How to undo it"
    card: sudo
cards:
  - id: tilde
    front: What does ~ mean in a Linux path such as ~/linuxcnc?
    back: Your home folder.
  - id: no-such-file
    front: The terminal says "No such file or directory". What do you check first?
    back: Where you are (pwd) and what is there (ls).
  - id: error-parts
    front: "LinuxCNC stops while it loads a wiring file, and shows \"interlock.hal:4: Pin does not exist\". What are the three parts of this message?"
    back: The file, the line number, and the problem.
  - id: rm
    front: "Your LinuxCNC setups are in the folder ~/linuxcnc. You want to start again with clean settings. What is safer than deleting the folder?"
    back: Renaming it with mv, so that you can go back.
  - id: sudo
    front: What does sudo in front of a command change?
    back: It runs as administrator, so a mistake can damage the whole system.
sources:
  - https://www.gnu.org/software/coreutils/manual/
---
## Typing instead of clicking

A terminal is a window where you type a command and get text back. AI tools use it all the time, so it helps to be able to read it.

Sam has a Linux PC that runs LinuxCNC, a program that controls CNC machines. Sam types `ls`, which lists the files in a folder:

```text
sam@pc:~/machine$ ls
interlock.hal  notes.txt
```

The first line shows the user, the computer, the current folder and then the command. The second line is the answer.

[[ask:prompt]]

## Five commands go a long way

```text
pwd         where am I?
ls          what is in this folder?
cd machine  go into the folder machine
cd ..       go back up one folder
cat x.txt   show what x.txt contains
```

Another day, Sam wants to read the settings file of a small mill, and expects it in the folder `mill`. From here on, only the $ is shown before each command:

```text
$ pwd
/home/sam
$ cd mill
$ cat mill.ini
cat: mill.ini: No such file or directory
```

[[ask:not-found]]

:::simpler
The computer is like a helper who takes words literally and only looks in the room you are standing in. If it can't find something, first ask which room you are in.
:::

## Error messages are clues

LinuxCNC reads its signal wiring from text files that end in `.hal`. They say, for example, which switch is connected to what. Someone wrote a file named `typo.hal`, and LinuxCNC answered with this real message:

```text
typo.hal:6: Pin 'and2.0.output' does not exist
```

[[ask:read-error]]

When you ask an AI for help, paste the **exact** message. "It doesn't work" leaves it guessing.

## Commands can destroy things

`sudo` runs a command as administrator. It may ask for your password, but not whether the command is a good idea. `rm` deletes. With `-rf` it deletes a whole folder without asking.

LinuxCNC normally keeps your own machine setups in the folder `linuxcnc`, inside your home folder. Look at this command:

```bash
rm -rf ~/linuxcnc
```

[[ask:reset-config]]

:::deeper
A safer way to get the same clean start:

```bash
mv ~/linuxcnc ~/linuxcnc-old
```

`mv` moves or renames. If the fresh start doesn't help, first move the new folder away, if there is one. Then give the old one its name back:

```bash
mv ~/linuxcnc ~/linuxcnc-new
```

```bash
mv ~/linuxcnc-old ~/linuxcnc
```
:::

## Say it yourself

[[ask:own-words]]
