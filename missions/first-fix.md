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
    ask: "In your copy, one temperature is a real 0. What did the agent's first version print for it, and was that right?"
    model: "I changed the 14:00 reading to 0 in a copy of sample.csv and ran the program. It should print 14:00 OK, because 0 is a real reading below the limit. If it printed NO READING, the code tested for \"nothing\" in a way that includes zero."
sources:
  - https://github.com/m0602232/interlock/tree/main/practice/tempwatch
  - https://learn.microsoft.com/windows/package-manager/winget/
---
## What you will do

tempwatch is a real program in your GitHub repository `m0602232/interlock`, beside the app you are reading now. Its fault is real too.

You need a Windows, Mac or Linux PC, and an AI coding agent that can work in a folder, such as Claude Code. No machine, no LinuxCNC.

**How far this has been tested:** the program, its tests and the Git steps were run on Linux. The steps on Windows have **not** been tested. If something goes wrong, keep the exact message.

## Get the tools

Open this page on the PC too, so that you can copy the commands: `m0602232.github.io/interlock`

On Windows, open the Start menu, type **Terminal** and open it. Paste one command at a time and press Enter. Git keeps the versions of a project, and Python runs the program. If Windows asks for permission, agree.

```powershell
winget install --id Git.Git -e
```

```powershell
winget install --id Python.Python.3.13 -e
```

Close Terminal and open it again. Check that both answer with a version number:

```bash
git --version
```

```bash
python --version
```

You need Python 3.11 or newer. If `python` isn't found or opens the Microsoft Store, try `py --version`. If that works, type `py` instead of `python` from here on. On Mac and Linux it may be `python3`.

If you have no AI agent yet, install it now. Follow the instructions on its own website.

## Get the project

The first command copies the project into a new folder named `interlock`. The second one goes into the practice folder.

```bash
git clone https://github.com/m0602232/interlock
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

Start your agent in the `tempwatch` folder. With Claude Code, type `claude` in the same Terminal window and press Enter. With another agent, use its command to open a folder.

Write your own brief first. tempwatch should print NO READING when a temperature is missing. Then compare it with this one and use the better of the two:

```prompt
Goal: an empty temperature reading prints NO READING instead of OK.
Context: tempwatch.py in this folder. With sample.csv, the line for 14:10 is wrong.
Limits: real readings, including 0 and below, work as before. Don't change the file formats. Don't add other people's code. Change only files in this folder. Don't commit, I do that myself.
Done means: the old tests pass, and a new test in test_tempwatch.py fails on the old code and passes on the new.
First step: show me the cause and your plan. Wait for my answer before you edit.
```

Does its plan match what you saw? If not, say so before it edits. If it does, tell it to go ahead. It may ask before it changes a file or runs a command. Read each question before you agree.

## Check its work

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
