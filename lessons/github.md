---
id: github
title: How a change gets accepted
short: GitHub
minutes: 11
example: tempwatch
scene: "You use tempwatch and have found a fault. When the sensor cable comes loose, the temperature is missing from the file, and tempwatch still says OK. You want to get this fixed in the original project, which belongs to someone else."
can: take a change from a problem to an accepted pull request
yours:
  machine: LinuxCNC takes changes through GitHub in this same way. A first-hand bug report is as welcome as code.
  sensor: Home Assistant and ESPHome merge many small documentation fixes. They are good places to practise.
  tool: Use branches and pull requests in your own project too. An AI's work then always waits for your review.
questions:
  - id: big-feature
    scene: "Besides the fix, you would like tempwatch to draw graphs, which is a large new feature. The owners don't know you."
    ask: "What gives it the best chance of being accepted?"
    options:
      - "Ask first, in an issue, whether they want it"
      - "Build and test all of it first, so there is something to judge"
      - "Publish your own version first, and link to it from an issue"
    answer: 1
    why: "The people who accept it must also look after it for years. If they don't want the feature, they will refuse it, however well it is built."
    card: ask-first
  - id: guess-line
    kind: line
    scene: "Someone sent this bug report about tempwatch. It is good, but one line is weak."
    ask: "Tap the line that states a cause as a fact, although the person is only guessing."
    lang: "words"
    code: |
      tempwatch 1.2, Windows 11, Python 3.13
      I started it and then pulled out the sensor cable
      It printed OK for the next ten minutes
      The CSV library can't handle unplugged sensors
      I expected a warning that the reading is missing
    answer: 4
    why: "The other lines say what was used, done, seen or expected. This one is a theory, and here it is wrong: the library reads the empty value correctly, and tempwatch then counts it as 0 degrees. A theory is welcome if you mark it as one."
    card: report
  - id: red-check
    scene: "You sent tempwatch a pull request that corrects one line in its manual. An automatic check turns red, and the failure is in a program file you never touched."
    ask: "What do you do first?"
    options:
      - "Read the log of the failed check"
      - "Fix the other file as well, so that the check can pass"
      - "Ask for a merge anyway, since the failure isn't yours"
    answer: 1
    why: "The log tells you what failed. Then see whether the main branch fails in the same way. If it does, say so in a comment. An unrelated fix only makes your change harder to review."
    card: red-check
  - id: undo
    scene: "A change to tempwatch was merged yesterday, and others already have it. It turns out to be wrong."
    ask: "What is the normal way back?"
    options:
      - "Add a new commit that takes the change back"
      - "Remove the commit, as if it had never been there"
      - "Ask everyone to go back to an older copy"
    answer: 1
    why: "Others already have the change in their copies. If it disappears from the history, their copies no longer fit together with yours. A new commit on top corrects it for everybody, and anyone can see later what happened."
    card: undo
  - id: own-words
    kind: explain
    scene: "You have fixed the fault. tempwatch used to count a missing temperature as 0 degrees and print OK. Now it prints NO READING. The owner knows nothing about this yet. You may decide how you tested it."
    ask: "Write the description for your pull request, in two or three sentences."
    model: '"When the sensor is unplugged, the reading is empty and tempwatch printed OK. It now prints NO READING. I added a test for an empty reading and checked that real temperatures, including 0, work as before. An AI agent wrote the repair, and I ran it myself." It says why, what, and how you know.'
    points:
      - "Why it is needed: what went wrong"
      - "What changes"
      - "How you know that it works"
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
    front: A bad change has been merged, and others already have it. How do you take it back?
    back: With a new commit that undoes it. Removing it from the history would break other people's copies.
  - id: description
    front: Which three questions should a pull request description answer?
    back: Why is it needed, what changes, and how do you know it works?
sources:
  - https://docs.github.com/en/pull-requests
  - https://git-scm.com/docs/git-revert
  - https://git-scm.com/docs/git-restore
---
## Code is the easy part

tempwatch is shared on the website **GitHub**, like thousands of other programs. Anyone can offer a change, and the owners decide whether to accept it. Many refusals have little to do with the code.

An **issue** is a public message on a project's page, about a problem or an idea.

[[ask:big-feature]]

## The path of a change

On your side:

```text
fork          your own copy, online
branch        a separate line of work
commit        one saved step
pull request  "please take this"
```

On the owners' side:

```text
review        people and checks
merge         it joins the main branch
release       users get the version
```

**Git** is the tool that keeps the history, on your own computer. **GitHub** is a website where projects keep that history in public, and where the talking happens. GitLab and Codeberg work in much the same way.

You need a fork only where you aren't allowed to write. In your own project you start with a branch. The **main branch** is the accepted version, and a merge puts your branch into it.

:::simpler
Nobody writes in the original. You take a copy, mark your changes, and hand it in. The owner reads only the marks, asks about some of them, and then copies them into the original.
:::

:::deeper Stuck in a merge conflict?
Sometimes two people change the same line. Git can't know which one is right, so it stops and marks both versions in the file. This is a **merge conflict**. Nothing is broken. You choose the right text, remove the marks and commit. If you want to start over, `git merge --abort` takes you back.
:::

## A report people can act on

Before anyone fixes the fault, they must understand it. tempwatch uses a **library**, which is ready-made code from someone else, to read the file. CSV is the file's format: values with commas between them.

[[ask:guess-line]]

## When the check turns red

Many projects test every pull request automatically. Green means passed, red means failed. Each check keeps a **log**, which is the text it printed while it ran. Red is normal, and it isn't a judgement of you.

[[ask:red-check]]

:::deeper Which of 60 changes broke it?
Something broke between two versions, with 60 commits between them? `git bisect` finds the commit that broke it. It picks the middle one, you test it, and it drops the half that can't be guilty. About six tests are enough. An AI agent can run this for you, if you give it a command that fails when the fault is there.
:::

## The way back

Git can bring back every version of a file that you have committed. So commit first, then let an AI try things, and look at the difference afterwards.

It can't bring back what was never committed, and it can't undo what a command did elsewhere, such as a sent e-mail.

[[ask:undo]]

:::deeper The three commands
You can also ask an AI agent for the result in plain words, such as "take back yesterday's commit, and keep the history".

```text
git restore  drop an edit that you
             haven't committed
git revert   add a commit that undoes
             an older one
git reset    move your branch back to
             an older commit
```

Use `git reset` only for commits that nobody else has yet.
:::

## Say it yourself

Did an AI write the repair? Then say so in your pull request, and say what you tested yourself. Some projects have rules for this, and a few refuse such code. Look in the project's `CONTRIBUTING.md` before you start.

[[ask:own-words]]
