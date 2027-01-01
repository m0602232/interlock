# Interlock

Short lessons on building with AI tools, for people who work with real machines. LinuxCNC is the example throughout.

- Six phone lessons of 5 to 8 minutes, and two optional PC missions
- Questions before answers, and review cards that return just before you forget
- Works offline. Your progress stays with you

**Open it:** https://m0602232.github.io/interlock/

On an Android phone, open that address in Chrome and choose **Add to Home screen** or **Install** from the menu.

Everything is taught in simulation. Finishing it doesn't qualify anyone to commission a real machine.

## Where things are

| Folder | What is in it |
|---|---|
| `lessons/` | One text file per lesson. `index.json` sets the order |
| `missions/` | The PC missions |
| `checks/` | The starting check, the two final checks, and `validate.mjs`, which checks every file |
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

The HAL circuits were run in LinuxCNC 2.9.4, and both missions were run on a clean Debian 13. The Windows (WSL) steps have not been tested yet.

## Publishing

Every push to `main` is checked and then published with GitHub Pages. Turn it on once: **Settings > Pages > Source: GitHub Actions**.
