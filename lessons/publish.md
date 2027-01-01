---
id: publish
title: Share it so others can use it
short: Publishing
minutes: 11
example: tempwatch
scene: "Imagine that you wrote tempwatch. It works in your workshop, and you want to put it on GitHub so that others can use it."
can: publish a project with a licence, a version and no secrets
yours:
  machine: A machine setup is worth sharing too. Say which machine it's for, and that others must check every limit.
  sensor: If it's for Home Assistant or ESPHome, look at how their own projects are laid out, and follow that.
  tool: Publish early and small. A tool that does one thing with a clear README beats a big one without.
questions:
  - id: no-licence
    scene: "You find just the code you need in someone's public repository. It has no licence."
    ask: "May you build it into tempwatch and publish that?"
    options:
      - "No, not without permission"
      - "Yes, if I name the author and link to the original"
      - "Yes, since the author chose to make it public"
    answer: 1
    why: Being able to read something doesn't give you the right to reuse it. Without a licence the author keeps all rights. Open an issue and ask for one. Many have just forgotten.
    card: no-licence
  - id: gpl
    scene: "You build small boxes that warn when a cabinet gets too hot, and you sell one to a neighbour. The program inside is someone else's GPL program, and you have changed a few lines."
    ask: "What can the neighbour ask you for?"
    options:
      - "The code of the program, with your changes"
      - "Only the code of the original, because your changes are yours"
      - "Nothing, because the neighbour paid for a box and not for a program"
    answer: 1
    why: "You may sell GPL programs, also inside a device. But whoever gets the program also has a right to its code, with your changes, under the GPL. If you don't want that, write your own part from the beginning, or ask the author for other terms."
    card: gpl
  - id: version
    scene: "You rename the setting limit to hot_limit. After the update, tempwatch stops working for everyone until they edit their settings file."
    ask: "Which next version number warns them best?"
    options:
      - 2.0.0
      - 1.5.0
      - 1.4.3
    answer: 1
    why: Many projects number versions as breaking, new, fixed. People's files stop working, so the first number goes up, however small the edit was.
    card: version
  - id: leaked
    scene: "You also have a public repository for your home automation. In a commit, a saved step from last month, you find the token that lets programs control your home."
    ask: "What do you do first?"
    options:
      - "Cancel that token"
      - "Delete the line, and commit the change"
      - "Make the repository private"
    answer: 1
    why: Programs search GitHub for secrets all the time, so assume that someone has it. Cancelling makes the copy worthless. Cleaning up can wait a few minutes.
    wrong:
      2: The old commit still shows it to anyone who looks at the history.
      3: That stops new readers, but not someone who already copied it.
    card: leaked
  - id: own-words
    kind: explain
    scene: "Someone finds tempwatch on GitHub. They have never heard of it and want to know whether to try it."
    ask: "Write the first three sentences of its README."
    model: "\"tempwatch warns you when a machine's electronics cabinet gets too hot. It reads temperatures from a file, and needs only Python 3.11 or newer. It is not a safety device: if the PC stops, so do the warnings.\" It says what it does, what you need, and where its limits are."
    points:
      - "What it does"
      - "What you need to run it"
      - "What it isn't good for"
    card: readme
cards:
  - id: no-licence
    front: Public code without a licence. May you reuse it?
    back: No. Ask the author to add one.
  - id: gpl
    front: You pass on a program that contains GPL code, free or for money. What does the GPL ask of you?
    back: That whoever gets it can also get the code of the whole program, under the GPL.
  - id: version
    front: In version 2.3.1, what do the three numbers usually tell you?
    back: Breaking changes, new features, fixes.
  - id: leaked
    front: A password was public for five minutes. What do you do first?
    back: Cancel or change it. Then clean up.
  - id: readme
    front: What should the first lines of a README answer?
    back: What does it do, what do I need, and what is it not for?
sources:
  - https://choosealicense.com/no-permission/
  - https://semver.org/
  - https://docs.github.com/en/code-security/secret-scanning
---
## May I use this?

Before you publish tempwatch, you look at what others have shared. A public **repository** on GitHub is a project that anyone can open and read. A **licence** is a text in which the author says what others may do with it.

[[ask:no-licence]]

## Licences in one minute

MIT, Apache and GPL are names of common licences. A number such as 3.0 is the version of the licence.

```text
MIT, Apache  use it, keep the author's
             name and licence text
GPL          use it, and share what you
             publish on the same terms
no licence   look, don't use
```

LinuxCNC, for example, is mostly under the GPL. This is a guide and not legal advice. If money depends on it, ask someone who knows.

[[ask:gpl]]

:::deeper Must you say that an AI wrote it?
Who owns what an AI writes is still unsettled in many countries. In someone else's project, follow its rules about AI. In your own README, one honest sentence is enough.
:::

## Numbers that make a promise

A **release** is a version you stand behind, with a number and a note of what changed.

tempwatch is at version 1.4.2. Those are three separate numbers. For each release you decide which one goes up, and the numbers after it go back to 0. Many projects follow the same rule for this, called **semantic versioning**.

Each user sets the temperature limit in their own file, `settings.toml`, with the line `limit = 45`.

[[ask:version]]

:::simpler
The last number says "safe to update". The middle one says "there is something new". The first one says "read the notes before you update".
:::

## Keep secrets out

A **token** is a long password for programs. Passwords and tokens belong in a file of their own that is never published. Write that file's name in `.gitignore`, the list of files that Git must leave alone. Publish an example file with made-up values instead.

[[ask:leaked]]

:::deeper
Git remembers old versions, so the secret stays in the history after you delete the line. There are tools that rewrite the whole history, such as `git filter-repo`, but they are awkward, and copies may exist elsewhere. So cancel first. Then decide whether cleaning is still worth it.
:::

## Where people will find it

```text
GitHub release  files of any kind
PyPI            Python tools
HACS            Home Assistant extras
forums          your first users
```

PyPI is the public collection from which Python users install packages. HACS is a community store for Home Assistant, a home automation program.

Start with GitHub. Add the others when somebody asks for them.

## Say it yourself

A **README** is the text that people see first on a project's page. This is what you know about tempwatch:

- It reads times and temperatures from a file, and prints OK, TOO HOT or NO READING.
- It needs Python 3.11 or newer, and no other packages.
- The limit is in `settings.toml`.
- It runs on an ordinary PC. If the PC stops, tempwatch stops too.
- It has five tests, and you wrote it in two evenings.

[[ask:own-words]]
