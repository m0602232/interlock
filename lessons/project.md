---
id: project
title: Find your way around any project
short: Projects
minutes: 9
example: tempwatch
scene: "You have just found tempwatch on GitHub and think it could be useful in your workshop. You have never seen its files before."
can: open an unfamiliar project and judge whether to build on it
yours:
  machine: "LinuxCNC is on GitHub too. Open github.com/LinuxCNC/linuxcnc in your browser, and look for the same skeleton: README, licence, tests."
  sensor: Before you buy a sensor, look for its driver project and check when someone last answered an issue.
  tool: Give your tool these same files from the first day. People will find their way without asking you.
questions:
  - id: what-runs
    kind: line
    scene: "These are the files of tempwatch. Each time someone proposes a change to it, automatic checks start, for example a test run."
    ask: "Tap the file that says which checks start, and when."
    code: |
      README.md
      CONTRIBUTING.md
      pyproject.toml
      .github/workflows/main.yml
      src/tempwatch.py
      tests/test_tempwatch.py
    answer: 4
    why: "On GitHub, the files in .github/workflows say what starts by itself, and when. The tests folder holds the tests, but a workflow decides which of them run."
    card: workflows
  - id: alive
    scene: "You want to run tempwatch in your workshop for years. You have ten minutes to judge whether someone will still fix it when it breaks."
    ask: "What tells you most?"
    options:
      - "The dates of the last answers to problem reports"
      - "The number of stars, compared with similar projects"
      - "The quality of its README and website"
    answer: 1
    why: Stars and a fine website can outlive the people who did the work. Answers from last month show that someone is still there.
    card: alive
  - id: pinned
    scene: "This is that other program's dependency list. Suppose the newest versions are now pyserial 3.7 and paho-mqtt 2.2."
    ask: "What does a new user get when they install the program today?"
    code: |
      dependencies = [
        "pyserial>=3.5",
        "paho-mqtt==1.6.1",
      ]
    options:
      - "pyserial 3.7 and paho-mqtt 1.6.1"
      - "pyserial 3.7 and paho-mqtt 2.2"
      - "pyserial 3.5 and paho-mqtt 1.6.1"
    answer: 1
    why: "Two equals signs mean exactly this version. The other sign means this version or any newer one, and Python's installer normally takes the newest."
    card: pinned
  - id: old-readme
    scene: "An agent gives you a tour of another project, which you would like to use on an old PC. It says: \"The README promises that Python 3.9 is enough. But config.py, line 3, uses tomllib, and that came with Python 3.11.\""
    ask: "What do you do?"
    options:
      - "Look at that line, and tell the project"
      - "Trust the README, because the authors know their program best"
      - "Ask another AI which of the two is right"
    answer: 1
    why: "The agent compared two places that people rarely read together, and it named the line, so you can see it for yourself. The computer runs the code, and not the README. A report like this is a useful first contribution."
    card: quote-lines
  - id: own-words
    kind: explain
    ask: "You found a program on GitHub that could run part of your workshop. What do you look at before you depend on it?"
    model: Whether someone still answers issues, which licence it has, what it depends on, whether it has tests that run by themselves, and whether others report the problem I would have. Then I try it on something that doesn't matter.
    points:
      - "Whether someone still answers"
      - "Its licence"
      - "What it depends on, or whether it is tested"
    card: alive
cards:
  - id: workflows
    front: "A project is on GitHub, and automatic checks start each time someone proposes a change. In which folder do you see which checks start, and when?"
    back: In the .github/workflows folder.
  - id: alive
    front: "You want to depend on a program from GitHub. It has 9,000 stars. People still report problems, but nobody has answered for two years. What is the risk?"
    back: Nobody may be there to fix it. Stars show past interest, not present care.
  - id: pinned
    front: "A program needs paho-mqtt, which is code written by someone else. Its dependency list says \"paho-mqtt==1.6.1\". What is good about that, and what is bad?"
    back: "Good: everyone gets exactly this version, so it keeps working the same way. Bad: it gets no fixes until someone raises the number."
  - id: quote-lines
    front: "An AI agent gives you a tour of a project. Why do you ask for the file and line behind each claim?"
    back: "So that you can look for yourself where it matters, and show others where it is."
sources:
  - https://docs.github.com/en/actions/using-workflows/about-workflows
  - https://packaging.python.org/en/latest/specifications/version-specifiers/
---
## Every project has the same skeleton

Home automation, 3D printers, machine control: once you know the skeleton, a new project stops being a wall of files. Guess first, and read the explanation afterwards.

[[ask:what-runs]]

## What each part tells you

```text
README          what it is for
CONTRIBUTING    how to send help
LICENSE         what you may do with it
pyproject.toml  what it depends on
src/            the program itself
tests/          what must keep working
.github/        what runs by itself
```

Names vary. `pyproject.toml` is for Python. Projects in other languages have `package.json`, `Cargo.toml` or `platformio.ini`, and they do the same job.

Three more words from GitHub. An **issue** is a reported problem or a question. A **pull request** is a proposed change. **Stars** are like bookmarks: people click one to show interest.

:::simpler
Think of a machine you have never seen. You look for the nameplate, the manual, the wiring diagram and the service log before you look inside. A project has all four.
:::

## Is anyone still there?

[[ask:alive]]

## What it stands on

Few programs stand alone. A **dependency** is someone else's code that a project needs. A file such as `pyproject.toml` lists them, often with version numbers.

tempwatch needs none, so take another program for a moment. It sends sensor readings over the network, and it needs two: **pyserial** talks to devices on a cable, and **paho-mqtt** sends messages.

[[ask:pinned]]

:::deeper
Fixing one exact version is called **pinning**. Here it has a real reason. paho-mqtt 2 changed how programs receive messages, so many programs written for version 1 stopped working. Many projects also keep a **lock file**, which records the exact version of everything, including what the dependencies depend on.
:::

## Let an AI give the tour

This is one of the best uses of an AI agent. It reads the whole project in minutes, and it notices things that people miss. An **agent** is an AI that can open the files on your computer itself. Open the project's folder in it, and send this. Point 3 fits tempwatch, so change it for other projects.

```prompt
Read this project before you answer. Tell me:
1. what it does, in two sentences
2. which file starts it, and what happens then, step by step
3. where I would change how it reacts to a missing sensor reading
4. what the automatic checks cover, and what they don't

Give the file and line for every claim. If you haven't opened a file, say so.
```

[[ask:old-readme]]

## Say it yourself

[[ask:own-words]]
