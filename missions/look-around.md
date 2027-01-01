---
id: look-around
title: Look around a real project
short: Look around
minutes: 10
where: Phone
example: tempwatch
scene: "The lessons talk about issues, commits and workflows. Here you look at real ones. You only look, so nothing can break, and you need no account."
can: find the main parts of a project on GitHub
questions:
  - id: needs-python
    ask: What is the oldest version of Python that tempwatch works with, according to its README?
    options: ["3.9", "3.11", "3.13"]
    answer: 2
    why: "It says 3.11 or newer, and nothing else. A good README tells you what you need before you install anything. Did you also see \"Known problem\"? The owners tell you about the fault before you find it yourself."
  - id: why-commits
    kind: explain
    ask: Choose one commit that you opened. What was changed, and did the message tell you why?
    model: "For example, a commit named \"Give every task its context\" changed many lesson files. The message lists the reasons. A commit that only says \"update\" would leave you guessing."
  - id: when-checks
    ask: When do this project's checks run, according to the workflow file?
    options: ["On every push to main, and on pull requests", "Once every night", "Only when the owner presses a button"]
    answer: 1
    why: The part named "on" near the top says when. The part named "jobs" says what.
sources:
  - https://github.com/m0602232/interlock
---
## Open the project

Each link opens GitHub in a new tab. Come back here after each step. GitHub's pages change now and then, so a button may look different.

[Open tempwatch's folder](https://github.com/m0602232/interlock/tree/main/practice/tempwatch)

tempwatch sits in a folder of a larger project: the repository of the Interlock app, which you are using now. So everything after this step is about both of them.

You see tempwatch's files. Below them is the README, the text that people read first. Scroll down and read it. It takes one minute.

[[ask:needs-python]]

## See what has been changed

Every saved step is a commit, with a date and a message.

[Open the list of commits](https://github.com/m0602232/interlock/commits/main)

Tap the title of one of them. Red lines were removed, and green lines were added. This view is a **diff**. Don't try to understand all of it.

[[ask:why-commits]]

## See what runs by itself

[Open the workflow file](https://github.com/m0602232/interlock/blob/main/.github/workflows/check-and-publish.yml)

You don't need to know the language it is written in. Look for the word `on` near the top. Further down, find the step named "Test the practice project".

[[ask:when-checks]]

## One more, for a project you care about

Search for it in your browser, with the word GitHub. Good ones to try are LinuxCNC, Home Assistant and ESPHome. Open its **Issues** and read two of them: one that was answered, and one that wasn't.

You have now seen with your own eyes what the lessons talk about.
