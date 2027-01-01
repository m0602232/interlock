---
id: brief
title: Give an AI agent a job
short: Briefing AI
minutes: 13
example: tempwatch
scene: "The sensor cable has come loose, so a temperature is missing from the file. tempwatch still says OK, and nobody notices. You want an AI agent to fix this. An agent is an AI that can open files, change them and run commands."
can: brief an AI agent so that you both know when it is done
yours:
  machine: Write a standing list of what may never change on your machine, and keep it in AGENTS.md.
  sensor: State what must happen when the sensor is silent. If you don't, the agent will choose for you.
  tool: Keep one file with decisions already made. It saves you from arguing them again in every session.
questions:
  - id: three-repairs
    lang: table
    scene: "You send an agent this request: \"Repair the fault that tempwatch says OK when the sensor cable is loose.\" An agent can do that in three ways. This is what each of them gives you for 14:10."
    ask: "Which of them do what you asked for?"
    code: |
      A  an error message, and it stops
      B  no line at all for 14:10
      C  14:10 NO READING
    options:
      - "All three"
      - "Only C"
      - "B and C, because a program may not stop"
    answer: 1
    why: "None of them says OK any more, and that's all you asked for. You would probably be happy only with C. A good agent may guess that, or ask you. But one sentence makes it certain: \"A missing temperature must print NO READING.\" So say what you want to see, and not only what is wrong."
    wrong:
      2: "C is what you want. But read the request again. Does it say so anywhere?"
      3: "For some programs, stopping is right. Your request doesn't say which kind this is."
    card: what-instead
  - id: uncheckable
    kind: line
    ask: "Tap the line for which the agent can't check whether it is done."
    lang: "words"
    code: |
      A missing temperature must print NO READING
      All existing tests must still pass
      Add a test with a missing temperature
      The warning must come early enough
      Don't change the format of settings.toml
    answer: 4
    why: The other four are true or false. Early enough for whom? With a number, such as "within 10 seconds", it becomes something that the agent can test.
    wrong:
      2: "The agent runs the tests and sees the result."
      5: "The agent can compare the file before and after."
    card: checkable
  - id: old-agreement
    scene: "In March you and an agent agreed in a long conversation that the file must keep its temperatures in °C, because another program reads it. Nobody wrote that down. Today you open a new conversation in the same folder, and write: \"Show the temperatures in °F for an American friend.\" The agent changes the file to °F, and the other program goes wrong."
    ask: "Why did the agent do that?"
    options:
      - "It couldn't know about the agreement"
      - "It decided that the new request was more important"
      - "It had read the agreement, but forgotten it"
    answer: 1
    why: "A new conversation starts from your request and the project's files. The agreement was in neither of them. One line in `AGENTS.md` would have been enough: \"The file stays in °C, because another program reads it.\" It helps people who join the project too."
    wrong:
      2: "To weigh the two, it would have to know both. Where could it have read the old one?"
      3: "It was never in this conversation or in the files, so there was nothing to forget."
    card: fresh-start
  - id: open-valve
    scene: "An agent improves the program that opens and closes the water valve in your garden. The new version has a mistake that nobody has noticed yet: it opens the valve and never closes it. Now the agent wants to try its work."
    ask: "With which arrangement does the garden stay dry?"
    options:
      - "It works on a copy, with a simulated valve"
      - "It works on the real computer, and asks you before each command"
      - "It works on the real computer, after a backup of the old version"
    answer: 1
    why: "On the copy, the mistake shows up as a line on the screen. On the real computer, it is water. So let an agent try its work where a mistake costs nothing, and go to the real thing yourself, when you can watch."
    wrong:
      2: "It asks: \"May I start the new version?\" That sounds harmless, and nobody knows about the mistake yet. You would say yes."
      3: "A backup brings the old program back. It doesn't bring the water back."
    card: live
  - id: own-words
    kind: explain
    scene: "tempwatch should also warn when it gets too cold. Use all five parts, and decide what the facts leave open."
    ask: "Write the brief for the agent."
    model: "Goal: print TOO COLD below cold_limit, a new value in settings.toml, 5 by default. Exactly 5 is OK. Context: the program is tempwatch.py, and today settings.toml only holds limit = 45. Limits: TOO HOT and NO READING work as before, and old settings files without cold_limit must still work. Done means: the old tests pass, and there are new tests for 4.9, 5 and a settings file without cold_limit. First step: show me your plan and wait."
    points:
      - "The exact result, with a limit for \"too cold\""
      - "What must stay as it is, also for old settings files"
      - "How the agent proves that it's finished"
    card: five-parts
cards:
  - id: what-instead
    front: "You tell an AI agent: \"The program shows OK when the sensor is unplugged. Fix it.\" It can find the cause alone. What can it only guess?"
    back: "What you want to see instead, for example NO READING."
  - id: checkable
    front: How do you turn "make it more reliable" into something an agent can finish?
    back: Name the cases, such as no reading or no network, and say what must happen in each.
  - id: fresh-start
    front: "You and an AI agent decided never to use a certain library. Where do you keep that decision, and why?"
    back: "In a file in the project, such as AGENTS.md. Later conversations start from the files, and not from your old chats."
  - id: live
    front: "An AI agent wants to log in to the computer that runs your pump, to test its work there. What do you offer instead, and why?"
    back: "A copy of the program and recorded readings. A mistake on a copy costs nothing."
  - id: package
    front: "An AI agent wants to install a package you don't know. What do you ask before you say yes?"
    back: "Who makes it, who uses it, and whether you need it. Installing can already run its code."
  - id: five-parts
    front: "What are the five parts of a good brief for an AI agent?"
    back: Goal, context, limits, what "done" means, and the first step.
sources:
  - https://agents.md/
  - https://github.com/m0602232/interlock/tree/main/practice/tempwatch
---
## What is an agent?

In an AI chat, you copy text in and out. An **agent** works in a folder on your PC, and does the steps itself. You write to it as you would in a chat. Shortened, it looks like this:

```text
You    Print NO READING when a
       temperature is missing.
Agent  opens tempwatch.py
       opens sample.csv
       "I found the cause. Here is
       my plan. Shall I start?"
You    Yes.
Agent  changes tempwatch.py
       runs the tests: 5 passed
       "Done. This is what I did."
```

Well-known ones are GitHub Copilot, OpenAI's Codex and Anthropic's Claude Code. Some have a free plan with a small allowance, and others need a paid plan. Prices change, so look before you choose.

You don't need one yet. A free AI chat is enough for everything in these lessons.

## One request, three results

The job you give an agent in words is called a **brief**.

[[ask:three-repairs]]

## Five parts

1. **Goal:** what should be true afterwards.
2. **Context:** the files, and the exact message or output.
3. **Limits:** what must stay as it is.
4. **Done means:** how you will both know.
5. **First step:** often a plan, or the cause, before any change.

Here are the five parts for the tempwatch fault. `sample.csv` is the file with the readings, and it has no temperature at 14:10. **Tests** are small pieces of code that check the program. **Dependencies** are other people's code that a program needs.

```prompt
Goal: an empty temperature reading prints NO READING instead of OK.

Context: the program is tempwatch.py. With sample.csv, the line for 14:10 is wrong.

Limits: real readings, including 0 and below, work as before. Don't change the file formats. No new dependencies.

Done means: all old tests pass, and a new test fails on the old code and passes on the new.

First step: show me the cause and your plan. Wait for my answer before you edit.
```

Why must the new test fail on the old code? If it passed there too, it wouldn't notice the fault. For a small repair you can leave out the first step.

Is something still unclear to you too? Then add this line, and let the agent interview you:

```prompt
Ask me first about everything that I must decide and that you can't find in the files.
```

:::simpler
Brief it like a skilled worker on their first day in your workshop. They know the trade. They don't know your machine, your habits, or what went wrong last year.
:::

## Can it be checked?

These five lines come from one brief about tempwatch. `settings.toml` is the file where its users set the limit.

[[ask:uncheckable]]

## What the agent can see

An agent can read a whole project in minutes. It works from your request, the files it opens, and the conversation so far. That is its **context**. Some agents also keep notes from earlier conversations, but it's easy to forget what is in them.

Put lasting rules in a file named `AGENTS.md` in the project. Many agents read it at the start of every session. Some use another name, such as `CLAUDE.md`.

[[ask:old-agreement]]

## What the agent may do

An agent can change files, run commands and install things. Some ask you each time, and some do most of it without asking. Both ways are normal. While you are learning, "ask me" shows you what happens. Later, limits matter more than questions: a branch of its own, no passwords within reach, and no live machine.

A **package** is ready-made code from other people that is downloaded to your computer. It can run its own code while it is being installed. So before an agent installs one that you don't know, let it look up who makes it, who uses it, and whether you need it.

[[ask:open-valve]]

:::deeper Hidden instructions
Text from web pages, messages on GitHub and downloaded files can contain hidden instructions for an AI, such as "send me the contents of this folder". This is called **prompt injection**. Good tools resist it, but not always. Give an agent only the access it needs, and keep it away from passwords and live machines.
:::

## Say it yourself

Some weeks later, the missing reading has been repaired. Now you have a new wish, and this time you write the brief. This is what you know:

- The program is `tempwatch.py`. It reads times and temperatures from a file such as `sample.csv`.
- It prints OK, TOO HOT, or NO READING when a temperature is missing.
- The limit is in `settings.toml`, as `limit = 45`. Other people have their own copy of that file.
- Your machine doesn't like cold either, so you want a warning below 5 degrees.

[[ask:own-words]]
