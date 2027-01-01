---
id: first-pr
title: Open and merge a pull request
short: First pull request
minutes: 25
can: take a change through a pull request on GitHub
questions:
  - id: review-self
    kind: explain
    ask: Read your own change on GitHub as if a stranger had sent it. What would you ask them?
    model: Good questions are, for example, "What happens with 0?", "Why is this line changed too?" and "How do I see that the test fails without the fix?" If your description already answers them, it's a good one.
  - id: what-published
    ask: You merge into main. What starts by itself in this repository?
    options:
      - The checks run again, and then the app is published
      - Nothing, until you make a release by hand
      - Everyone who has the app gets a message
    answer: 1
    why: The file .github/workflows/check-and-publish.yml says so. Open the Actions tab and watch it run.
sources:
  - https://docs.github.com/en/pull-requests
---
## Before you start

Finish the mission "Repair a real bug with an AI" first. You need its branch, with your commit on it.

The repository is your own, so you can't bother anyone. The steps are the same in a stranger's project, except that you would start from a fork.

## Send your branch

In the same folder as before:

```bash
git push -u origin fix-missing-reading
```

The first time, a browser window may open and ask you to sign in to GitHub.

## Open the pull request

Go to your repository on GitHub. It offers **Compare & pull request** for the new branch. If it doesn't, open the **Pull requests** tab and choose **New pull request**.

Write the description yourself: why, what, and how you know. Then create it.

## Review it

Open the **Files changed** tab. You can press the plus sign beside a line to comment on it, as a reviewer would.

[[ask:review-self]]

Further down, the checks are running. One of them runs the tempwatch tests, including your new one. If it turns red, open its log and read the last lines. Give the exact text to your agent. Then commit and push to the same branch, and the pull request updates itself.

## Merge it

When the checks are green, press **Merge pull request**.

[[ask:what-published]]

Back on your PC, return to `main` and fetch the result:

```bash
git switch main
```

```bash
git pull
```

You have now done what every contributor to every project on GitHub does. The next one can be for someone else.
