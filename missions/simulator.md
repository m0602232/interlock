---
id: simulator
title: Start a simulated machine
short: Simulator
minutes: 30
can: start a simulated CNC machine on your own PC
questions:
  - id: what-runs
    kind: explain
    ask: While the simulator is open, run the ps command from the last step. Which of the programs do you recognise, and what does each one do?
    model: axis is the window, milltask reads the G-code and decides what comes next, io looks after tools and emergency stop state, and rtapi_app runs the fast control loop.
sources:
  - https://learn.microsoft.com/windows/wsl/install
  - https://github.com/LinuxCNC/linuxcnc/blob/master/docs/src/getting-started/getting-linuxcnc.adoc
---
## Before you start

This mission belongs to the optional LinuxCNC track. You need a Windows 11 PC, administrator rights and about 5 GB of free space. Nothing here touches a real machine, and Windows stays as it is.

**How far this has been tested:** the Linux steps were run on a clean Debian 13, and the simulator opened. The Windows part has **not** been tested. If something goes wrong there, note the exact message. That is useful too.

Open this page on the PC, so that you can copy the commands.

## Install Linux inside Windows

WSL is Microsoft's own way to run Linux inside Windows. Right-click **PowerShell**, choose **Run as administrator**, and enter:

```powershell
wsl --install -d Debian
```

Restart if Windows asks you to. Then open **Debian** from the Start menu. It asks for a new user name and password. Nothing appears while you type the password. That is normal.

Check which version you got:

```bash
cat /etc/os-release
```

You want 13 (trixie). Version 12 should also work, with an older LinuxCNC.

## Install LinuxCNC

```bash
sudo apt update
```

```bash
sudo apt install git nano linuxcnc-uspace
```

The first line fetches the list of available software. The second installs Git, a small text editor and LinuxCNC. It is a large download.

## Start the machine

```bash
linuxcnc /usr/share/doc/linuxcnc/examples/sample-configs/sim/axis/axis.ini
```

A window with a 3D picture should open. Then:

1. Click the red **emergency stop** button to release it.
2. Click the **power** button beside it.
3. Click **Home All**.
4. Choose an axis and hold **+** or **-** to move it.

**No window?** Copy the full text from the terminal. The next mission needs only the terminal, so you can carry on without the picture.

## See what is running

Leave the simulator open. Open a second Debian window and enter:

```bash
ps -eo args | grep -E "axis|milltask|rtapi_app|^io"
```

[[ask:what-runs]]
