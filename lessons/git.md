---
id: git
title: Save points you can trust
short: Git
loop: 1
minutes: 7
can: save, compare and undo changes with Git
yours:
  machine: Put your machine's settings folder in Git today. It is the cheapest insurance you can have.
  sensor: Commit the working setup before you add the sensor, so that you can always get back.
  tool: Your tool's history will show others how and why it grew.
questions:
  - id: why-git
    ask: You changed three files last night. Today nothing works. What helps most?
    options:
      - A list of exactly which lines changed since it last worked
      - A faster computer
      - Asking an AI to rewrite all three files
    answer: 1
    why: The fault is most likely in what changed. Git can show you those lines and bring the old ones back.
    card: what-changed
  - id: read-diff
    ask: What will the spindle permit do after this change?
    options:
      - Work as before, only one line is gone
      - Stay FALSE whatever the switches do
      - Stay TRUE whatever the switches do
    answer: 2
    why: Without addf the gate never runs. One removed line can matter more than fifty added ones.
    card: minus
  - id: undo
    ask: A bad change was committed yesterday and others already have it. What undoes it most cleanly?
    options:
      - git restore, which brings back the last commit
      - git revert, which adds a new commit that undoes it
      - Deleting the repository and starting again
    answer: 2
    why: The bad change is already in the last commit, so restore would only bring it back. Revert keeps the history honest for everyone.
    card: restore-revert
  - id: secret
    ask: You committed a password by accident, then deleted it in the next commit and published the project. Are you safe?
    options:
      - Yes, the password is no longer in the file
      - No, it is still in the history
      - Yes, nobody reads old commits
    answer: 2
    why: Git keeps every version, and programs search public projects for secrets. Change the password at once.
    card: secrets
  - id: own-words
    kind: explain
    ask: Explain the difference between Git and GitHub.
    model: Git is a tool on my own computer that records versions of files. GitHub is a website that stores Git projects, so people can share, discuss and review changes.
    card: git-github
cards:
  - id: what-changed
    front: Something worked yesterday and fails today. What is your first question?
    back: What changed since it last worked? git diff and git log can show you.
  - id: minus
    front: In a diff, what do - and + at the start of a line mean?
    back: "- is a removed line. + is an added line."
  - id: restore-revert
    front: git restore or git revert? A) an edit you haven't committed, B) a bad commit others already have
    back: A) git restore. B) git revert.
  - id: secrets
    front: You published a password in a Git project and then deleted it. What must you do?
    back: Change the password. The old version is still in the history.
  - id: git-github
    front: Can you use Git without GitHub?
    back: Yes. Git works on your own computer. GitHub is one place to share the project.
sources:
  - https://git-scm.com/docs/git-restore
  - https://git-scm.com/docs/git-revert
---
## It worked yesterday

[[ask:why-git]]

Git records save points of a folder. Each one is a **commit**: what changed, when, by whom, and a short message saying why. The folder with its history is a **repository**, or repo.

## Making a save point

```bash
git add interlock.hal
git commit -m "Spindle needs closed door and start request"
```

`add` chooses what goes in. `commit` saves it with a message. Write the reason, not "changes".

:::simpler
`add` is putting things in a box. `commit` is closing the box and writing on the lid. You can fill the box calmly, and only close it when the contents belong together.
:::

With AI this matters more than ever. Commit **before** you let an AI edit anything. Then you can always see what it did, and go back.

## Reading a change

`git diff` shows edits you haven't put in the box yet:

```diff
 loadrt threads name1=slow period1=1000000
 loadrt and2
-addf and2.0 slow
 net door-closed    and2.0.in0
```

[[ask:read-diff]]

## Going back

```text
git restore FILE   throw away edits not yet committed
git revert ID      add a commit that undoes an old one
git log            list the commits and their IDs
```

Be careful with `restore`: edits you never committed are gone for good.

[[ask:undo]]

:::deeper
A **branch** is a separate line of commits, so you can try something without touching the version that works. On GitHub you then open a **pull request**: "here is my branch, please review it and take it in". You will do that in the next loop.
:::

## What must never go in

[[ask:secret]]

## Say it yourself

[[ask:own-words]]
