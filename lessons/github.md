---
id: github
title: How a change gets accepted
short: GitHub
minutes: 8
can: take a change from a problem to an accepted pull request
yours:
  machine: LinuxCNC takes changes through GitHub in this same way. A first-hand bug report is as welcome as code.
  sensor: Home Assistant and ESPHome merge many small documentation fixes. They are good places to practise.
  tool: Use branches and pull requests in your own project too. An AI's work then always waits for your review.
questions:
  - id: big-feature
    ask: You want to add a large feature to a project you have never contributed to. What gives it the best chance?
    options:
      - Ask in an issue whether they want it, before you build it
      - Build and test all of it first, so there is something to judge
      - Publish your own version, and link to it from an issue
    answer: 1
    why: The people who accept it must also look after it for years. A finished feature that nobody wanted is refused just as often as a bad one.
    card: ask-first
  - id: guess-line
    kind: line
    ask: This is a good bug report with one weak line. Tap the line that is a guess and not something the person saw.
    code: |
      tempwatch 1.2, Windows 11, Python 3.13
      I started it and then pulled out the sensor cable
      It printed OK for the next ten minutes
      The CSV library can't handle unplugged sensors
      I expected a warning that the reading is missing
    answer: 4
    why: The other lines are facts or a wish. This one is a theory, and here it is wrong. A theory is welcome if you mark it as one.
    card: report
  - id: red-check
    ask: Your pull request changes one line of documentation. An automatic check fails in a file you never touched. What do you do first?
    options:
      - Read the check's log, and see whether the main branch fails too
      - Fix the other file as well, so that the check can pass
      - Ask for a merge anyway, since the failure isn't yours
    answer: 1
    why: The log tells you what failed. If the main branch fails in the same way, say so in a comment. An unrelated fix only makes your change harder to review.
    card: red-check
  - id: undo
    ask: A change was merged yesterday, and others already have it. It turns out to be wrong. What is the normal way back?
    options:
      - git revert, which adds a new commit that undoes it
      - git restore, which brings back the last committed version
      - git reset, and then force the older history onto GitHub
    answer: 1
    why: The bad change is the last committed version, so restore gives it right back. Forcing old history breaks the copy that everyone else has.
    card: undo
  - id: own-words
    kind: explain
    ask: Write the description for a pull request that makes tempwatch print NO READING when the sensor is unplugged. Two or three sentences.
    model: '"When the sensor is unplugged, the reading is empty and tempwatch printed OK. It now prints NO READING. I added a test for an empty reading and checked that real temperatures, including 0, work as before." It says why, what, and how you know.'
    card: description
cards:
  - id: ask-first
    front: Why ask in an issue before you build a large feature for someone else's project?
    back: They will have to maintain it. They may not want it, or may want it done another way.
  - id: report
    front: Which four things does a useful bug report contain?
    back: Your version and system, what you did, what happened, and what you expected.
  - id: red-check
    front: A check fails on your pull request, in code you didn't change. What is the first step?
    back: Read the log, then see whether the main branch fails too.
  - id: undo
    front: git restore or git revert? A) an edit you haven't committed, B) a bad commit that others already have
    back: A) restore. B) revert.
  - id: description
    front: Which three questions should a pull request description answer?
    back: Why is it needed, what changes, and how do you know it works?
sources:
  - https://docs.github.com/en/pull-requests
  - https://git-scm.com/docs/git-revert
  - https://git-scm.com/docs/git-restore
---
## Code is the easy part

Most changes that get refused are refused for reasons that have nothing to do with code.

[[ask:big-feature]]

## The path of a change

```text
issue         a problem or an idea
fork          your own copy
branch        a separate line of work
commit        one saved step
pull request  "please take this"
review        people and checks
merge         now part of it all
```

**Git** is the tool that keeps the history, on your own computer. **GitHub** is a website where projects keep that history in public, and where the talking happens. GitLab and Codeberg work in much the same way.

You need a fork only where you aren't allowed to write. In your own project you start with a branch.

:::simpler
Nobody writes in the original. You take a copy, mark your changes, and hand it in. The owner reads only the marks, asks about some of them, and then copies them into the original.
:::

## A report people can act on

[[ask:guess-line]]

## When the check turns red

Most projects test every pull request automatically. Red is normal, and it isn't a judgement of you.

[[ask:red-check]]

## The way back

Every saved step can be undone. That is why it's safe to let an AI try things: commit first, and look at the difference afterwards.

[[ask:undo]]

:::deeper
Something broke between two versions, with 60 commits between them? `git bisect` picks the middle one, you test it, and it halves the rest. Six tests are enough. An AI agent can run this for you, if you give it a command that fails when the fault is there.
:::

## Say it yourself

[[ask:own-words]]
