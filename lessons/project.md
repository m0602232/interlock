---
id: project
title: Find your way around any project
short: Projects
minutes: 6
can: open an unfamiliar project and judge whether to build on it
yours:
  machine: Try this on LinuxCNC's own repository. Find the workflow files and see what every proposed change must pass.
  sensor: Before you buy a sensor, look for its driver project and check when someone last answered an issue.
  tool: Give your tool these same files from the first day. People will find their way without asking you.
questions:
  - id: what-runs
    kind: line
    ask: Someone proposes a change, and checks start by themselves. Tap the file that decides what those checks are.
    code: |
      README.md
      CONTRIBUTING.md
      pyproject.toml
      .github/workflows/check.yml
      src/tempwatch.py
      tests/test_tempwatch.py
    answer: 4
    why: GitHub reads the files in .github/workflows and runs them on every proposed change. The tests folder holds the tests, but the workflow decides which of them run, and when.
    card: workflows
  - id: alive
    ask: You have ten minutes to judge whether a project is safe to depend on. What tells you most?
    options:
      - How recent issues and pull requests were answered
      - How many stars it has, compared with similar projects
      - How complete its README and website are
    answer: 1
    why: Stars and a fine website can outlive the people who did the work. Answers from last month show that someone is still there.
    card: alive
  - id: pinned
    ask: paho-mqtt has since reached version 2.2. What does a new user get when they install this project?
    code: |
      dependencies = [
        "pyserial>=3.5",
        "paho-mqtt==1.6.1",
      ]
    options:
      - paho-mqtt 1.6.1, and the newest pyserial from 3.5 up
      - The newest version of both, since newer ones include the old
      - Exactly pyserial 3.5 and paho-mqtt 1.6.1
    answer: 1
    why: Two equals signs mean exactly this version. The other sign means this version or any newer one.
    card: pinned
  - id: no-such-file
    ask: An AI gives you a tour of the project above. It says the alarm logic is in alarm.py at line 40. There is no alarm.py. What do you make of it?
    options:
      - Its other claims about the project need checking too
      - The file is created when the project is installed
      - It means tempwatch.py, so the rest can be trusted
    answer: 1
    why: It may have answered from what such projects usually look like, and not from this one. Ask it to open the files and quote the lines.
    card: quote-lines
  - id: own-words
    kind: explain
    ask: You found a project that could run part of your workshop. What do you look at before you depend on it?
    model: Whether someone still answers issues, which licence it has, what it depends on, whether it has tests that run by themselves, and whether others report the problem I would have. Then I try it on something that doesn't matter.
    card: alive
cards:
  - id: workflows
    front: Where do you look to see what GitHub runs on every proposed change?
    back: In the .github/workflows folder.
  - id: alive
    front: A project has 9,000 stars, and its last answered issue is two years old. What is the risk?
    back: Nobody may be there to fix it. Stars show past interest, not present care.
  - id: pinned
    front: A project lists "paho-mqtt==1.6.1". What is good about that, and what is bad?
    back: Good, it keeps working the same way. Bad, it gets no fixes until someone raises the number.
  - id: quote-lines
    front: How do you make an AI's tour of a project easy to check?
    back: Ask for the file and line behind every claim, then open a few of them.
sources:
  - https://docs.github.com/en/actions/using-workflows/about-workflows
  - https://packaging.python.org/en/latest/specifications/version-specifiers/
---
## Every project has the same skeleton

Home automation, 3D printers, machine control: once you know the skeleton, a new project stops being a wall of files. Guess first.

[[ask:what-runs]]

## What each part tells you

```text
README          what it is for
CONTRIBUTING    how to send help
LICENSE         what you may do
pyproject.toml  what it depends on
src/            the program itself
tests/          what must keep working
.github/        what runs by itself
```

Names vary. `pyproject.toml` is for Python. Projects in other languages have `package.json`, `Cargo.toml` or `platformio.ini`, and they do the same job.

:::simpler
Think of a machine you have never seen. You look for the nameplate, the manual, the wiring diagram and the service log before you look inside. A project has all four.
:::

## Is anyone still there?

[[ask:alive]]

## What it stands on

Few programs stand alone. A **dependency** is someone else's code that this project needs.

[[ask:pinned]]

:::deeper
The pin in this example has a real reason. paho-mqtt 2 changed how programs receive messages, so programs written for version 1 stopped working. Many projects also keep a **lock file**, which records the exact version of everything, including what the dependencies depend on.
:::

## Let an AI give the tour

This is one of the best uses of an AI agent, if you can check what it says.

```prompt
Read this project before you answer. Tell me:
1. what it does, in two sentences
2. which file starts it, and what happens then, step by step
3. where I would change how it reacts to a missing sensor reading
4. what the automatic checks cover, and what they don't

Give the file and line for every claim. If you haven't opened a file, say so.
```

[[ask:no-such-file]]

## Say it yourself

[[ask:own-words]]
