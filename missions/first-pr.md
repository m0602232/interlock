---
id: first-pr
title: Open and merge a pull request
short: First pull request
minutes: 25
example: tempwatch
scene: "In the mission before this one, you fixed a fault in tempwatch. When a temperature is missing, it now says NO READING and not OK. The fix is only on your PC so far."
can: take a change through a pull request on GitHub
questions:
  - id: review-self
    kind: explain
    ask: Read your own change on GitHub as if a stranger had sent it. What would you ask them?
    model: Good questions are, for example, "What happens with 0?", "Why is this line changed too?" and "How do I see that the test fails without the fix?" If your description already answers them, it's a good one.
  - id: what-published
    scene: "This repository holds tempwatch, and also the Interlock app that you are using now. You have merged your change into main."
    ask: "What starts by itself?"
    options:
      - The checks run again, and then the app is published
      - Nothing, until you make a release by hand
      - Everyone who has the app gets a message
    answer: 1
    why: "The file .github/workflows/check-and-publish.yml says so. Open the Actions tab and watch it run. In a fork, the last part fails unless you have switched on GitHub Pages there. That does no harm."
sources:
  - https://docs.github.com/en/pull-requests
---
## Before you start

Finish the mission "Repair a real bug with an AI" first. Your repair is saved on your PC, on the branch `fix-missing-reading`. Now you ask for it to be added to `main`, the official version. That request is called a **pull request**.

You do this inside your own copy on GitHub, so you can't bother anyone. In a stranger's project the steps are the same, and then the last one is theirs.

**How far this has been tested:** the commands that run only on your PC were run on Linux. Sending the branch and the steps on GitHub's pages have **not** been tested, so a button may have another name.

## Send your branch

On your PC, open Terminal and go to the folder from last time:

```bash
cd interlock/practice/tempwatch
```

```bash
git status
```

It should say "On branch fix-missing-reading" and "nothing to commit". If it names another branch, enter `git switch fix-missing-reading`. If it lists changed files, finish the last step of the other mission first.

Now send the branch to GitHub:

```bash
git push -u origin fix-missing-reading
```

On Windows, a browser window should open the first time and ask you to sign in to GitHub. On Linux, you signed in with `gh auth login` in the first mission. If Git asks for a password, don't type your GitHub password, because GitHub doesn't accept it here. Enter `gh auth login` first, and then try again. At the end, the answer should name your branch.

## Open the pull request

Open your own copy on GitHub in your browser and sign in. The address is `github.com/YOUR-NAME/interlock`.

**If your copy is a fork:** open its **Actions** tab once and allow the workflows, or the checks won't run. Choose **Compare & pull request**. If you don't see it, open the **Pull requests** tab and choose **New pull request**. Then set **base** to `main` and **compare** to `fix-missing-reading`.

In a fork, GitHub first suggests sending it to the original project. Change the **base repository** to your own copy.

Write the description yourself, in three short parts:

- **Why:** what was wrong.
- **What:** what you changed.
- **How you know:** what you ran, and what you saw.

Then press **Create pull request**.

## Review it

On the page of your pull request, open the **Files changed** tab. Red lines were removed and green lines are new. Point at a line and press the plus sign to write a comment, as a reviewer would.

[[ask:review-self]]

## Wait for the checks

Go back to the **Conversation** tab and scroll down. GitHub is now running this project's checks. It can take a few minutes.

The one named `check` tests the whole repository, including tempwatch and your new test. Another one, named `publish`, is skipped. That is right at this point.

If `check` turns red, open it and read the last lines of the step that failed. Give that exact text to your agent, and test its repair on your PC. Then send it to the same branch:

```bash
git add .
```

```bash
git commit -m "Repair what the checks found"
```

```bash
git push
```

The pull request updates itself, and the checks start again.

## Merge it

When `check` is green, press **Merge pull request**, and then confirm. **Merge** means that your change becomes part of `main`.

[[ask:what-published]]

Back in Terminal on your PC, return to `main` and fetch the result:

```bash
git switch main
```

```bash
git pull
```

Run tempwatch once more. Now `main` also says NO READING for 14:10.

```bash
python tempwatch.py sample.csv
```

These are the steps that people use to change projects all over GitHub. The next one can be for someone else.
