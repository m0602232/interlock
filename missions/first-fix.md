---
id: first-fix
title: Repair a real bug with an AI
short: First fix
minutes: 45
can: find, fix and prove a bug with an AI agent
questions:
  - id: saw-it
    ask: What did tempwatch print for 14:10 before the fix?
    options: ["14:10 OK", "14:10 NO READING", "Nothing for 14:10"]
    answer: 1
    why: The reading is missing, and the program says that all is well. Now you have seen the fault yourself, which is worth more than any description.
  - id: zero-test
    kind: explain
    ask: Did the agent's first version handle a real 0 correctly? How did you find out?
    model: I added a row with 0 to a copy of sample.csv and ran the program. It should print OK. If it printed NO READING, the code tested for "nothing" in a way that includes zero.
sources:
  - https://github.com/m0602232/interlock/tree/main/practice/tempwatch
  - https://learn.microsoft.com/windows/package-manager/winget/
---
## What you will do

Your repository holds a small program called **tempwatch**. It says OK when its sensor is unplugged. You will see the fault, have an AI agent fix it, and prove that it's fixed.

You need a Windows, Mac or Linux PC, and an AI coding agent that can work in a folder, such as Claude Code. No machine, no LinuxCNC.

**How far this has been tested:** the program, its tests and the Git steps were run on Linux. Installing on Windows has **not** been tested. If something goes wrong, keep the exact message.

## Get the tools

On Windows, open **Terminal** and enter these one at a time. Then close it and open it again.

```powershell
winget install --id Git.Git -e
```

```powershell
winget install --id Python.Python.3.13 -e
```

Check that both answer:

```bash
git --version
```

```bash
python --version
```

On Mac and Linux the last command may be `python3`. Use that from here on.

## Get the project

```bash
git clone https://github.com/m0602232/interlock
```

```bash
cd interlock/practice/tempwatch
```

Run the program, and then its tests:

```bash
python tempwatch.py sample.csv
```

```bash
python -m unittest
```

Look at the line for 14:10. Then look at what the tests say.

[[ask:saw-it]]

All four tests pass, and the program is still wrong. Remember this the next time someone says "all tests pass".

## Make a branch

```bash
git switch -c fix-missing-reading
```

Now you can't spoil anything. The version that was there is safe on `main`.

## Brief the agent

Open the `tempwatch` folder in your agent. Write your own brief first, without looking back. Then compare it with this one and use the better of the two:

```prompt
Goal: an empty temperature reading prints NO READING instead of OK.
Context: tempwatch.py in this folder. With sample.csv, the line for 14:10 is wrong.
Limits: real readings, including 0 and below, work as before. Don't change the file formats. No new dependencies. Change only files in this folder.
Done means: the old tests pass, and a new test fails on the old code and passes on the new.
First step: show me the cause and your plan. Wait for my answer before you edit.
```

Does its plan match what you saw? If not, say so before it edits.

## Check its work

See every changed line:

```bash
git diff
```

Then run the program and the tests again. Also try a real zero: copy `sample.csv` to `zero.csv`, change one temperature to 0, and run the program on the copy. Delete the copy afterwards.

[[ask:zero-test]]

## Save it

`git status` lists the files that changed. There should be two, the program and its tests. Update the README too, because the known problem is gone.

```bash
git add .
```

```bash
git commit -m "Show NO READING when the sensor gives nothing"
```

If Git asks who you are, it prints the two commands to use. The name and address become public, so you may prefer the private address from your GitHub settings, under **Emails**.

The next mission turns this into a pull request.
