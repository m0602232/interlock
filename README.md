# Interlock

Short lessons on working with real software projects and AI tools, for people who like machines and automation.

- Phases with their own starting point, which skips only what you clearly know
- Phone lessons of 6 to 12 minutes, and missions on a real small project
- An optional track about LinuxCNC
- Questions before answers, and review cards that return just before you forget
- Works offline. Your progress stays with you

**Open it:** https://m0602232.github.io/interlock/

On an Android phone, open that address in Chrome and choose **Add to Home screen** or **Install** from the menu.

Everything is taught in simulation. Finishing it doesn't qualify anyone to commission a real machine.

## Where things are

| Folder | What is in it |
|---|---|
| `lessons/` | One text file per lesson. `index.json` sets the phases and the order |
| `examples/` | The introduction to the example program that lessons share |
| `missions/` | The missions, one for the phone and the rest for a PC |
| `checks/` | The starting checks, the final checks, and `validate.mjs`, which checks every file |
| `practice/` | A small program with a real bug, for the PC missions |
| `app/` | The program. `rules.js` decides what to review and when, `main.js` draws the screens |
| `tests/` | Tests of the rules, and one that uses the app like a person would |
| `vendor/`, `fonts/` | Other people's work, with their licences |

There is no build step. What you see in the files is what runs.

## Try it on your computer

You need Node 22 or newer and Python.

```bash
npm run check
```

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## How far the lessons are tested

The Python examples and the first two missions' commands were run on Linux. In the LinuxCNC track, the HAL circuits were run in LinuxCNC 2.9.4, and the missions on a clean Debian 13. The commands of the first PC mission also run on Windows, tested by GitHub after each change. The other Windows steps have not been tested.

## Publishing

Every push to `main` is checked and then published with GitHub Pages. Turn it on once: **Settings > Pages > Source: GitHub Actions**.
