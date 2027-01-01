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
    wrong:
      2: "It may ask people to run the tests. But it's a text for people, and starts nothing."
      3: "It lists what the program needs. It doesn't say when something starts."
      6: "It contains the tests themselves. Something else must start them."
    card: workflows
  - id: two-projects
    lang: table
    scene: "Two programs on GitHub can do a job that you will need for years. You couldn't repair either of them yourself. Next year, a change in Windows stops both from working."
    ask: "Which one is more likely to be repaired, and why?"
    code: |2
                       A          B
      stars            9,200      310
      last release     2 years    5 months
      open issues      38         64
      last answer      19 months  4 days
    options:
      - "B, because someone still answers"
      - "A, because it has far more users"
      - "A, because fewer problems are open"
    answer: 1
    why: "A repair needs a person who does it. In B, someone answered four days ago. Open issues are normal in a program that people use. What counts is that they get answers."
    wrong:
      2: "Stars show how many people once liked it. In 19 months, none of them has answered a question."
      3: "There may be fewer because people have stopped writing. Look at when the last one got an answer."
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
    wrong:
      2: "Look at the two signs again. One of them allows newer versions, and the other doesn't."
      3: "`>=3.5` allows 3.5, but the installer takes the newest version that is allowed."
    card: pinned
  - id: old-python
    scene: "You want to use another project on an old PC that has Python 3.9. Its README says that this is enough. An agent has read the whole project, and it reports: \"The first lines of config.py load a part of Python named tomllib. Python has had tomllib only since version 3.11.\" config.py is read each time the program starts."
    ask: "What happens when you start the program on the old PC?"
    options:
      - "It stops at once with an error"
      - "It runs, as the README promises"
      - "It runs until you change a setting"
    answer: 1
    why: "The computer follows the code, and not the README. Python 3.9 can't find tomllib, so the start ends there. The README was probably right once, and nobody updated it. An agent notices this easily, because it reads both. Tell the owners, with the file and the line. That's a useful first contribution."
    wrong:
      2: "A README is a text that a person wrote, perhaps years ago. The computer never reads it."
      3: "config.py is read at every start, and not only when a setting changes."
    card: quote-lines
  - id: own-words
    kind: explain
    scene: "A friend wants to let a program from GitHub water the garden for three weeks, while nobody is at home. \"It has 9,000 stars,\" your friend says, \"so it must be good.\""
    ask: "What should your friend look at before the holiday, and why?"
    model: "Look at whether someone still answers problems, because stars don't repair anything. Look at what it needs, and whether those versions are fixed, so that an update doesn't change it while you're away. Then let it run for a week while you are at home, and see what it does when the network is gone."
    points:
      - "Whether someone still looks after it, and not only the stars"
      - "What it depends on, or how it is tested"
      - "A trial while someone is at home"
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

[[ask:two-projects]]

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

[[ask:old-python]]

## Say it yourself

[[ask:own-words]]
