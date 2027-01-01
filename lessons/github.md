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
  - id: small-enough
    scene: "Besides the repair, you would like tempwatch to draw graphs. You could build that in two weeks of evenings. It needs a large drawing library and makes the program three times as long. Suppose that the owners' rules for contributions say: \"tempwatch must stay small enough to read in ten minutes.\""
    ask: "You build it, test it well and send it. What is the most likely answer?"
    options:
      - "No, because it isn't what they want tempwatch to be"
      - "Yes, because it is finished and well tested"
      - "No, because a stranger may not send new functions"
    answer: 1
    why: "Your work may be perfect and still be refused. The owners must look after it for years, and they have said what they want. Two sentences in an issue would have told you this before the two weeks."
    wrong:
      2: "Tests show that it works. They don't show that the owners want it."
      3: "Anyone may send a change. What matters is whether it fits the project."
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
    wrong:
      2: "They did that themselves, so they know it."
      3: "They saw that on the screen."
      5: "A wish isn't a claim about the cause. It helps the owners to understand you."
    card: report
  - id: red-log
    lang: table
    scene: "Your pull request corrects one word in tempwatch's manual. The automatic check turns red. This is the end of its log. On the main branch, the same check was green yesterday."
    ask: "What is the most likely cause?"
    code: |
      test_limit ............ passed
      test_empty ............ passed
      test_download ......... FAILED
        example.org did not answer
        (waited 30 seconds)
    options:
      - "Another computer on the internet didn't answer"
      - "Your change has broken the manual"
      - "Someone has broken the program since yesterday"
    answer: 1
    why: "One test needs a file from another computer, and that one was silent for 30 seconds. Your word in the manual has nothing to do with it. Start the check again, or ask the owners to do so. The log is short to read, and it saves you from repairing something that isn't broken."
    wrong:
      2: "The failing test says what it waited for. Does the manual appear there?"
      3: "A fault in the program would show as a wrong result. Here the test never got that far."
    card: red-check
  - id: comes-back
    scene: "Yesterday a bad change was merged into tempwatch. This morning Anna copied the main branch to her PC, and the bad change came with it. At noon the owner removes it from the history of the main branch, as if it had never been there. In the evening Anna sends her own work from her copy, and the owner merges it."
    ask: "What does the main branch contain now?"
    options:
      - "Anna's work and the bad change"
      - "Only Anna's work"
      - "Only what was there at noon, because Git refuses Anna's copy"
    answer: 1
    why: "Anna's copy still contains the bad change, and a merge brings in everything that is missing in the main branch. So you don't remove what others already have. You add a new commit that undoes it. Anna gets that commit too, and the change stays away."
    wrong:
      2: "Her branch also carries what she copied in the morning."
      3: "Git has no reason to refuse. To Git, the bad change is one more commit that the main branch doesn't have."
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

[[ask:small-enough]]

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

[[ask:red-log]]

:::deeper Which of 60 changes broke it?
Something broke between two versions, with 60 commits between them? `git bisect` finds the commit that broke it. It picks the middle one, you test it, and it drops the half that can't be guilty. About six tests are enough. An AI agent can run this for you, if you give it a command that fails when the fault is there.
:::

## The way back

Git can bring back every version of a file that you have committed. So commit first, then let an AI try things, and look at the difference afterwards.

It can't bring back what was never committed, and it can't undo what a command did elsewhere, such as a sent e-mail.

[[ask:comes-back]]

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
