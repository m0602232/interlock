---
id: first-fix
title: Repair a real bug with an AI
short: First fix
minutes: 45
example: tempwatch
scene: "The sensor cable came loose at 14:10, so that temperature is missing from the file. tempwatch still says OK. You will see this fault yourself, have an AI agent fix it, and prove that it's fixed."
can: find, fix and prove a bug with an AI agent
questions:
  - id: saw-it
    ask: What did tempwatch print for 14:10 before the fix?
    options: ["14:10 OK", "14:10 NO READING", "Nothing for 14:10"]
    answer: 1
    why: The reading is missing, and the program says that all is well. Now you have seen the fault yourself, which is worth more than any description.
  - id: zero-test
    kind: explain
    ask: "In your copy, one temperature is a real 0. What did the program print for it, and is that right?"
    model: "I changed the 14:00 reading to 0 in a copy of sample.csv and ran the program. It printed 14:00 OK, and that is right, because 0 is a real reading below the limit. If it had printed NO READING, the code would have mixed up \"nothing\" and zero."
sources:
  - https://github.com/m0602232/interlock/tree/main/practice/tempwatch
  - https://learn.microsoft.com/windows/package-manager/winget/
---
## What you will do

tempwatch is a real program in this app's public repository on GitHub, `m0602232/interlock`. Its fault is real too.

You need a Windows, Mac or Linux PC, a free GitHub account, and an AI. The best kind here is a coding agent, which can open and change files in a folder. An ordinary AI chat works too, and then you move the text yourself. No machine, no LinuxCNC.

No GitHub account yet? Make one at `github.com/signup`, and confirm your e-mail address before you go on.

You can do this in parts. After "Get the project" is a good place to stop.

**How far this has been tested:** GitHub runs the commands of this mission on a Windows computer each time the mission changes, from installing the tools to proving the repair. Signing in, the text editor and the agent's own work aren't part of that. If something goes wrong, keep the exact message.

## Get the tools

Open this page on the PC too, so that you can copy the commands: `m0602232.github.io/interlock`

**On Windows:** open the Start menu, type **Terminal** and open it. Paste one command at a time and press Enter. Git keeps the versions of a project, and Python runs the program. 

`winget` is Microsoft's own installer. These two commands install Git, from the Git project, and Python, from the Python Software Foundation. Windows may ask for permission for these two, and that is expected.

```powershell
winget install --id Git.Git -e
```

```powershell
winget install --id Python.Python.3.13 -e
```

**On Linux** with Debian or Ubuntu, such as a LinuxCNC PC, one command does it. `gh` is GitHub's own tool, and you need it to sign in:

```bash
sudo apt install git python3 gh
```

Then sign in. Choose **GitHub.com** and **HTTPS**, and answer yes when it asks about signing in Git:

```bash
gh auth login
```

**On both:** close Terminal and open it again. Check that both answer with a version number:

```bash
git --version
```

```bash
python --version
```

You need Python 3.11 or newer. If `python` isn't found or opens the Microsoft Store, try `py --version`. If that works, type `py` instead of `python` from here on. On Mac and Linux it may be `python3`.

## Get an AI agent

Skip this if you already use one, or if you would rather use a free AI chat. This mission uses **Claude Code** as the example. The Interlock app was written with it. Others, such as OpenAI's Codex and GitHub Copilot, do the same job.

- **Cost:** GitHub Copilot has a free plan with a small allowance, and it works with the GitHub account you need here anyway. Claude Code isn't part of Claude's free plan, so it needs a paid plan or account. Prices change, so look before you install anything.
- **What leaves your PC:** the agent sends your requests, and the files it reads, to the company that runs the AI. Here everything is public anyway. Think about it before you use it on private files.

GitHub describes the plans and the ways to start on [its Copilot pages](https://docs.github.com/en/copilot/get-started/plans). For Claude Code, the instructions are on [its own page](https://code.claude.com/docs/en/setup). On Windows, this is one of the ways:

```powershell
winget install Anthropic.ClaudeCode
```

Close Terminal and open it again.

## Get the project

You need a copy on GitHub that you are allowed to change. If `m0602232` is your own account, you have it already. Everyone else makes a **fork**: sign in to GitHub, open [the repository](https://github.com/m0602232/interlock), press **Fork**, and then **Create fork**.

The first command copies the project to your PC, into a new folder named `interlock`. Put your own account name in place of `YOUR-NAME`. The second command goes into the practice folder.

```bash
git clone https://github.com/YOUR-NAME/interlock
```

```bash
cd interlock/practice/tempwatch
```

Stay in this folder for the whole mission. If you close Terminal and come back later, enter only the `cd` line again.

Run the program with the file of sample readings. You should see four lines, each with a time and a result.

```bash
python tempwatch.py sample.csv
```

At 14:10 the cable was loose, so the file has no temperature there. Look at what tempwatch prints for that time.

Now run its tests. They are small checks of the program. At the end you should see `Ran 4 tests` and `OK`. This OK is about the tests, and not about a temperature.

```bash
python -m unittest
```

[[ask:saw-it]]

All four tests pass, and the program is still wrong. Remember this the next time someone says "all tests pass".

## Make a branch

A **branch** is a separate line of work in the same project.

```bash
git switch -c fix-missing-reading
```

It should answer "Switched to a new branch". Now you can't spoil anything. The version that was there is safe on the branch `main`.

## Brief the agent

Start your agent in the `tempwatch` folder. With Claude Code, type `claude` in the same Terminal window and press Enter. The first time, it asks you to sign in.

Many agents now do most things without asking. While you are learning, choose the mode that asks first. In Claude Code, press **Shift+Tab** until it says that it asks before edits, or that it is in manual mode.

Write your own brief first. tempwatch should print NO READING when a temperature is missing. Then compare it with this one and use the better of the two:

```prompt
Goal: an empty temperature reading prints NO READING instead of OK.
Context: tempwatch.py in this folder. With sample.csv, the line for 14:10 is wrong.
Limits: real readings, including 0 and below, work as before. Don't change the file formats. Don't add other people's code. Change only files in this folder. Don't commit, I do that myself.
Done means: the old tests pass, and a new test in test_tempwatch.py fails on the old code and passes on the new.
First step: show me the cause and your plan. Wait for my answer before you edit.
```

Does its plan match what you saw? If not, say so before it edits. If it does, tell it to go ahead. Read each question it asks before you agree.

## No agent? Use a chat

Skip this if the agent did the work.

1. Open `tempwatch.py` and `test_tempwatch.py` from the practice folder in a text editor. On Windows you can enter `notepad tempwatch.py`.
2. Paste the brief into your AI chat. Below it, paste the text of both files, each with its name.
3. When you agree with its plan, ask for both files in full.
4. Replace the text in each file with the new one, and save.

A chat doesn't see the project on your PC, so don't trust it if it says that the tests pass. You find that out in the next step. It's more work, but you see every part of it.

## Check its work

A good agent has done most of these checks already, and you can ask it to show them. Here you do them once with your own hands. After that you know what its report means.

Open a second Terminal window and go to the same folder:

```bash
cd interlock/practice/tempwatch
```

See every changed line. A minus is an old line, and a plus is a new one. If the text fills the window, press the space bar to read on and `q` to leave.

```bash
git diff
```

Run the program and the tests again, with the same two commands as before. Now 14:10 should say NO READING. There should be at least five tests, all passing.

Next, try a real zero. Make a copy of the readings:

```bash
cp sample.csv zero.csv
```

Open the copy. On Windows you can enter `notepad zero.csv`. Change `14:00,38.5` to `14:00,0` and save it. Then run:

```bash
python tempwatch.py zero.csv
```

[[ask:zero-test]]

If something is wrong, tell the agent what you ran, what it printed and what you expected. Then check again. Delete the copy at the end:

```bash
rm zero.csv
```

## Prove the new test

A good test fails without the repair. This command puts the old program back for a moment and keeps the new test:

```bash
git stash push tempwatch.py
```

Run the tests. At the end you should see `FAILED`.

```bash
python -m unittest
```

Now bring the repair back, and run the tests once more. They should all pass.

```bash
git stash pop
```

If the tests also passed with the old program, the new test proves nothing. Bring the repair back first, and then tell the agent what you saw.

## Save it

Open `README.md` in the same folder. On Windows you can enter `notepad README.md`. Delete the part **Known problem** at the end, because it is gone now. Save the file.

```bash
git status
```

It should list three changed files: `README.md`, `tempwatch.py` and `test_tempwatch.py`. If you see another one, find out why before you go on.

```bash
git add .
```

```bash
git commit -m "Show NO READING when the sensor gives nothing"
```

It should answer "3 files changed". If Git asks who you are instead, it prints two commands. Enter both with your own name and address, and then the commit line again. The name and address become public. You may prefer the private address from your GitHub settings, under **Emails**.

The next mission turns this into a pull request.
