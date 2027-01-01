---
id: terminal
title: Find your way in a terminal
short: Terminal
loop: 0
minutes: 6
can: move around a Linux system and read its error messages
yours:
  machine: Your machine's settings are text files. Five commands are enough to find and read them.
  sensor: Sensor trouble often shows up first as one line of text in a terminal.
  tool: You will start and test your tool from here long before it has a window.
questions:
  - id: prompt
    ask: "The line says sam@pc:~/machine$ ls. Where is Sam?"
    options:
      - In the folder machine, inside Sam's home folder
      - In a folder named pc
      - On a website named machine
    answer: 1
    why: The part between the colon and the dollar sign is the current folder. The ~ sign means your home folder.
    card: tilde
  - id: not-found
    ask: What is the most useful next command?
    options:
      - sudo cat machine.ini
      - ls
      - Reinstall LinuxCNC
    answer: 2
    why: The file isn't in this folder under that name. ls shows what is really here. Admin rights can't read a file that doesn't exist.
    card: no-such-file
  - id: read-error
    ask: Where is the mistake?
    options:
      - In line 6 of typo.hal
      - LinuxCNC is not installed properly
      - In a file named output
    answer: 1
    why: The message gives the file, then the line number, then the problem. The pin is called out, not output.
    card: error-parts
  - id: reset-config
    ask: Your settings are broken. An AI suggests this to "reset" them. Do you run it?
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
    ask: An AI gives you a command you don't know. What do you check before you run it?
    model: What it changes or deletes, which folder it acts on, whether it needs sudo, and how I would undo it. If I can't answer, I ask for an explanation first.
    card: sudo
cards:
  - id: tilde
    front: What does ~ mean in a Linux path such as ~/linuxcnc?
    back: Your home folder.
  - id: no-such-file
    front: The terminal says "No such file or directory". What do you check first?
    back: Where you are (pwd) and what is there (ls).
  - id: error-parts
    front: "What do the parts of this tell you? interlock.hal:4: Pin does not exist"
    back: The file, the line number, and the problem.
  - id: rm
    front: You want to start again with clean settings. What is safer than deleting the folder?
    back: Renaming it with mv, so that you can go back.
  - id: sudo
    front: What does sudo in front of a command change?
    back: It runs as administrator, so a mistake can damage the whole system.
sources:
  - https://www.gnu.org/software/coreutils/manual/
---
## Typing instead of clicking

A terminal is a window where you type a command and get text back. AI tools use it all the time, so you need to read it even if you rarely write in it.

```text
sam@pc:~/machine$ ls
interlock.hal  notes.txt
```

The first line has the user, the computer, the current folder and then the command. The second line is the answer.

[[ask:prompt]]

## Five commands go a long way

```text
pwd         where am I?
ls          what is in this folder?
cd machine  go into the folder machine
cd ..       go back up one folder
cat x.txt   show what is in the file x.txt
```

Now Sam gets stuck:

```text
$ pwd
/home/sam
$ cd machine
$ cat machine.ini
cat: machine.ini: No such file or directory
```

[[ask:not-found]]

:::simpler
The computer is like a helper who takes words literally and only looks in the room you are standing in. If it can't find something, first ask which room you are in.
:::

## Error messages are clues

This is a real message from LinuxCNC:

```text
typo.hal:6: Pin 'and2.0.output' does not exist
```

[[ask:read-error]]

When you ask an AI for help, paste the **exact** message. "It doesn't work" leaves it guessing.

## Commands can destroy things

`sudo` runs a command as administrator. `rm` deletes. Neither asks whether you are sure.

```bash
rm -rf ~/linuxcnc
```

[[ask:reset-config]]

:::deeper
A safer way to get the same clean start:

```bash
mv ~/linuxcnc ~/linuxcnc-old
```

`mv` moves or renames. If the fresh start doesn't help, rename it back.
:::

## Say it yourself

[[ask:own-words]]
