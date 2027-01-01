---
id: simulator
title: Start a simulated machine
short: Simulator
minutes: 30
can: start a simulated CNC machine on your own PC
questions:
  - id: what-runs
    kind: explain
    scene: "You looked for axis, milltask, io and rtapi_app. If the simulator didn't open, skip the first half."
    ask: "Which of the four did you find, and what does each one do?"
    model: axis is the window, milltask reads the G-code and decides what comes next, io looks after tools and emergency stop state, and rtapi_app runs the fast control loop.
sources:
  - https://learn.microsoft.com/windows/wsl/install
  - https://github.com/LinuxCNC/linuxcnc/blob/master/docs/src/getting-started/getting-linuxcnc.adoc
---
## Before you start

LinuxCNC is a program that controls CNC machines. In this mission you install it on your PC and run a machine that exists only on the screen.

This mission belongs to the optional LinuxCNC track. You need a Windows 11 PC, administrator rights and about 5 GB of free space. Nothing here touches a real machine, and Windows stays as it is.

**How far this has been tested:** the Linux steps were run on a clean Debian 13, and the simulator opened. The Windows part has **not** been tested. If something goes wrong there, note the exact message. That is useful too.

Open this page on the PC, so that you can copy the commands. To paste into a terminal window, a right-click usually works. Press Enter after each command and wait until it has finished.

## Install Linux inside Windows

WSL is Microsoft's own way to run Linux inside Windows. Right-click **PowerShell**, choose **Run as administrator**, and enter:

```powershell
wsl --install -d Debian
```

Restart if Windows asks you to. Debian may then open by itself. If not, open **Debian** from the Start menu. The first time, it asks for a new user name and password. Nothing appears while you type the password. That is normal. Remember it, because you need it in the next step.

You are ready when you see a line that ends in `$`. This is the Debian window. All commands from here on go there, and not in PowerShell.

Check which version you got:

```bash
cat /etc/os-release
```

Look at the line that starts with PRETTY_NAME. You want 13 (trixie). Version 12 should also work, with an older LinuxCNC.

## Install LinuxCNC

```bash
sudo apt update
```

```bash
sudo apt install git nano linuxcnc-uspace
```

`sudo` means "as administrator", so Debian asks for the password you just made. The first command fetches the list of available software. The second installs three things: Git, which keeps the history of your files, nano, a small text editor, and LinuxCNC. If it asks whether to continue, press Y and Enter.

It is a large download. It has finished when the `$` line comes back. If a line starts with `E:`, something failed, so copy that line.

## Start the machine

```bash
linuxcnc /usr/share/doc/linuxcnc/examples/sample-configs/sim/axis/axis.ini
```

A window with a 3D picture should open. Then:

1. Click the red **emergency stop** button to release it.
2. Click the **power** button beside it.
3. Click **Home All**.
4. Choose an axis and hold **+** or **-** to move it. Its numbers should change, and the tool in the picture should move.

If the buttons are grey, check that steps 1 to 3 are done. The terminal stays busy while LinuxCNC is open. That is normal.

**No window?** Copy the full text from the terminal. The next mission needs only the terminal, so you can carry on without the picture.

## See what is running

When LinuxCNC starts, several programs start together. These are four of them:

```text
axis       the window you see and click
milltask   reads the G-code
io         tools, coolant, stop button
rtapi_app  the fast control loop
```

Leave the simulator open. Open a second Debian window from the Start menu and enter:

```bash
ps -eo args | grep -E "axis|milltask|rtapi_app|^io"
```

`ps` lists the programs that are running. `grep` keeps only the lines with the names you want. You will see long lines and a few extra ones, such as the `grep` command itself. Look for the four names.

[[ask:what-runs]]

When you are done, close the LinuxCNC window.
