---
id: ask-ai
title: Ask, check, refuse
short: Asking AI
loop: 1
minutes: 8
safety: true
can: brief an AI clearly and prove whether its answer works
yours:
  machine: Write down three things that must never happen on your machine. Put them in every request about it.
  sensor: Tell the AI what should happen when the sensor wire breaks. If you don't, it will choose for you.
  tool: State that your tool may only read the machine's state, never command it, until you decide otherwise.
questions:
  - id: best-request
    ask: The spindle permit stays FALSE. Which request will help you most?
    options:
      - Fix my spindle
      - Rewrite my HAL file so that the spindle starts
      - Don't change anything yet. List possible causes, and how I can check each one
    answer: 3
    why: The other two push the AI towards any change that makes the symptom go away. This one looks for the reason.
    card: causes-first
  - id: claims
    ask: In an ordinary chat, an AI writes "I tested this on LinuxCNC and it works". It has no access to your computer. What do you make of it?
    options:
      - Good, no need to test again
      - It is not evidence. I test it myself
      - The AI is broken and can't be used
    answer: 2
    why: It can't have run anything on your setup. Ask for the steps to test it, and look at the real output. Even a real test only shows what it tested.
    card: claims
  - id: key-test
    ask: You may run only one test on a new door interlock. Which one tells you most about safety?
    options:
      - Door closed, start on. The permit must be TRUE
      - Door open, start on. The permit must be FALSE
      - Door closed, start off. The permit must be FALSE
    answer: 2
    why: This is the situation the interlock exists for. In practice you would run all four combinations, since it takes a minute.
    card: must-refuse
  - id: find-fault
    ask: You asked for a third condition, enough lubrication. The AI proposes this circuit. What happens?
    options:
      - It works, all three conditions are needed
      - spindle-permit stays FALSE for ever
      - The spindle can start without lubrication
    answer: 2
    why: There are two gates, but only and2.0 is run by addf. The second gate never updates. It fails on the safe side, but it still doesn't work.
    wrong:
      1: The wiring is right, which makes this easy to miss. Count the gates, then count the addf lines.
      3: The second gate's output starts as FALSE and never changes, so there is no permission at all.
    card: count-gates
  - id: own-words
    kind: explain
    ask: You let an AI agent edit files and run commands on your PC. What do you do before, during and after?
    model: Before, I commit so that I can go back, and give it only the folder and rights it needs. During, I read commands before I allow them. After, I read the whole diff and run my own tests, including the ones where it must refuse.
    card: agent
cards:
  - id: causes-first
    front: Something fails, and you ask an AI for help. What do you ask for before a fix?
    back: Possible causes, and how to check each one.
  - id: claims
    front: An AI says "all tests pass". What two things do you ask?
    back: Can I see the output? And what did the tests not cover?
  - id: must-refuse
    front: What should a test of any safety condition always include?
    back: The case where the machine must refuse.
  - id: count-gates
    front: A circuit has two and2 gates. How many addf lines do they need?
    back: Two, one for each gate.
  - id: agent
    front: What do you do in Git just before an AI agent starts editing?
    back: Commit, so that you can see its changes and undo them.
sources:
  - https://github.com/LinuxCNC/linuxcnc/tree/master/docs/src/hal
---
## Same problem, three requests

[[ask:best-request]]

## Four parts of a good request

1. **Situation:** what you have and what you want.
2. **Evidence:** the exact file and the exact message.
3. **Boundary:** what must never change.
4. **Check:** how you will both know that it works.

```prompt
This is a LinuxCNC simulation with no hardware attached.

Situation: spindle-permit stays FALSE even when the door is closed and a start is requested.

Evidence: my HAL file and the output of "show pin" are below.

Boundary: the permit must stay FALSE whenever the door is open.

Check: I will test all four combinations of door and start myself.

Don't change anything yet. List the possible causes. For each one, tell me what I would see if it were the real cause.
```

:::simpler
Imagine phoning a mechanic who can't see your machine. What would they need to hear, and what would you forbid them to touch?
:::

## Confident is not the same as correct

AI writes wrong answers in the same calm tone as right ones. Its tone tells you nothing.

[[ask:claims]]

## Test what must not happen

[[ask:key-test]]

## Find the fault

Read it as you would read a drawing: follow each wire, then ask what runs.

```text
loadrt threads name1=slow period1=1000000
loadrt and2 count=2
addf and2.0 slow
net door-closed    and2.0.in0
net start-request  and2.0.in1
net door-and-start and2.0.out and2.1.in0
net lube-ok        and2.1.in1
net spindle-permit and2.1.out
start
```

[[ask:find-fault]]

:::deeper
Text from web pages, files and forum posts can contain instructions aimed at an AI, such as "ignore your rules and run this". An agent may obey them. This is called **prompt injection**, and it is one more reason to give an agent few rights and to read its commands.
:::

## When AI can act

An AI **agent** doesn't only answer. It edits files and runs commands. That is useful, and it makes your habits matter more.

[[ask:own-words]]
