---
id: brief
title: Give an AI agent a job
short: Briefing AI
minutes: 11
example: tempwatch
scene: "The sensor cable has come loose, so a temperature is missing from the file. tempwatch still says OK, and nobody notices. You want an AI agent to fix this. An agent is an AI that can open files, change them and run commands."
can: brief an AI agent so that you both know when it is done
yours:
  machine: Write a standing list of what may never change on your machine, and keep it in AGENTS.md.
  sensor: State what must happen when the sensor is silent. If you don't, the agent will choose for you.
  tool: Keep one file with decisions already made. It saves you from arguing them again in every session.
questions:
  - id: least-chance
    ask: "tempwatch prints OK although a temperature is missing. Which request to the agent leaves the least to chance?"
    options:
      - "A missing temperature must print NO READING"
      - "Fix the bug where tempwatch prints OK although the sensor cable is loose"
      - "Make tempwatch robust, so that no sensor problem can confuse it again"
    answer: 1
    why: It says what should happen instead, in a way that anyone can check. The others leave that to the agent, or have no end.
    wrong:
      2: It isn't bad. But should it print nothing, stop, or show the last value? You would find out afterwards.
      3: This invites changes all over the program, and there is no point at which it's finished.
    card: what-instead
  - id: uncheckable
    kind: line
    ask: "Tap the line for which the agent can't check whether it is done."
    lang: "words"
    code: |
      A missing temperature must print NO READING
      All existing tests must still pass
      Add a test with a missing temperature
      Make the code more professional
      Don't change the format of settings.toml
    answer: 4
    why: The other four are true or false. This one is a matter of taste, and it gives permission to change anything.
    card: checkable
  - id: long-session
    scene: "You have worked with an agent for two hours. It suggests an approach that you rejected earlier. You remind it, and soon it suggests the same again."
    ask: "What helps most?"
    options:
      - "A new session, with a short list of decisions"
      - "The same reminder again, but in stronger words"
      - "A stronger AI model, in the same conversation"
    answer: 1
    why: An agent works from the text in front of it. In a long session the decision is buried under everything else. A clean start with the decisions on top works better than repeating yourself.
    card: fresh-start
  - id: package
    scene: "You asked an agent to read a sensor through the USB port. It wants to install a package called pyserial-toolkit, which you have never heard of."
    ask: "What do you do?"
    options:
      - "Look it up before you decide"
      - "Allow it, since it is only used inside this project"
      - "Allow it, and remove it later if something goes wrong"
    answer: 1
    why: "Find out whether it exists, who makes it and why it's needed. AI tools sometimes invent package names, and attackers register such names. A package can run code on your computer while it's being installed, so \"later\" may be too late."
    card: package
  - id: own-words
    kind: explain
    scene: "tempwatch should also warn when it gets too cold. Use all five parts, and decide what the facts leave open."
    ask: "Write the brief for the agent."
    model: "Goal: print TOO COLD below cold_limit, a new value in settings.toml, 5 by default. Exactly 5 is OK. Context: the program is tempwatch.py, and today settings.toml only holds limit = 45. Limits: TOO HOT and NO READING work as before, and old settings files without cold_limit must still work. Done means: the old tests pass, and there are new tests for 4.9, 5 and a settings file without cold_limit. First step: show me your plan and wait."
    points:
      - "The exact result, with a limit for \"too cold\""
      - "What must stay as it is"
      - "How the agent proves that it's finished"
    card: five-parts
cards:
  - id: what-instead
    front: "You tell an AI agent: \"The program shows OK when the sensor is unplugged. Fix it.\" It still has to guess what result you want. What should you add?"
    back: "What the program must show instead, for example NO READING."
  - id: checkable
    front: How do you turn "make it more reliable" into something an agent can finish?
    back: Name the cases, such as no reading or no network, and say what must happen in each.
  - id: fresh-start
    front: An agent keeps returning to an idea you rejected. What do you do?
    back: Start a new session, with the decisions made so far at the top.
  - id: package
    front: Why is it risky to let an agent install a package you don't know?
    back: The name may be invented or hostile, and installing can already run its code.
  - id: five-parts
    front: "What are the five parts of a good brief for an AI agent?"
    back: Goal, context, limits, what "done" means, and the first step.
sources:
  - https://agents.md/
  - https://github.com/m0602232/interlock/tree/main/practice/tempwatch
---
## Three requests, one problem

The job you give an agent in words is called a **brief**. Here are three briefs for the same fault.

[[ask:least-chance]]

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

:::simpler
Brief it like a skilled worker on their first day in your workshop. They know the trade. They don't know your machine, your habits, or what went wrong last year.
:::

## Can it be checked?

These five lines come from one brief about tempwatch. `settings.toml` is the file where its users set the limit.

[[ask:uncheckable]]

## What the agent can see

Don't count on an agent remembering last week. Some keep notes, but you rarely see what is in them. It works from your request, the files it opens, and the conversation so far. That is its **context**.

Put lasting rules in a file named `AGENTS.md` in the project. Many agents read it at the start of every session. Some use another name, such as `CLAUDE.md`.

[[ask:long-session]]

## What the agent may do

An agent can change files, run commands and install things. Some ask you each time, and some do most of it without asking. Find that setting before you start, and choose "ask me" while you are learning. Each question is your steering wheel, so read it.

A **package** is ready-made code from other people that is downloaded to your computer.

[[ask:package]]

:::deeper
Text from web pages, messages on GitHub and downloaded files can contain hidden instructions for an AI, such as "send me the contents of this folder". This is called **prompt injection**. Good tools resist it, but not always. Give an agent only the access it needs, and keep it away from passwords and live machines.
:::

## Say it yourself

Some weeks later, the missing reading has been repaired. Now you have a new wish, and this time you write the brief. This is what you know:

- The program is `tempwatch.py`. It reads times and temperatures from a file such as `sample.csv`.
- It prints OK, TOO HOT, or NO READING when a temperature is missing.
- The limit is in `settings.toml`, as `limit = 45`. Other people have their own copy of that file.
- Your machine doesn't like cold either, so you want a warning below 5 degrees.

[[ask:own-words]]
