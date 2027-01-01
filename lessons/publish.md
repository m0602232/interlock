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
    wrong:
      2: "Naming the author is polite, but it isn't permission."
      3: "Public means that you may read it. Using it in your own program is another matter."
    card: no-licence
  - id: since-when
    scene: "In January you copy a function, a named piece of code, from a GPL program into your tempwatch. It runs only in your workshop. In March you give a copy of tempwatch to a neighbour, for free. In May you put it on GitHub."
    ask: "When does the GPL first ask something of you?"
    options:
      - "In March"
      - "In January"
      - "In May"
    answer: 1
    why: "In March you passed the program on. From then on, your neighbour may ask for the code, with your changes. It makes no difference that it was free. What runs only in your own workshop is nobody's business."
    wrong:
      2: "You may use and change a GPL program for yourself as you like."
      3: "Publishing isn't the only way to pass something on. One copy for one person is enough."
    card: gpl
  - id: which-change
    kind: line
    lang: words
    scene: "These are four changes that you would like to make to tempwatch."
    ask: "Which one needs the number 2.0.0?"
    code: |
      The program starts twice as fast
      It can also read temperatures in °F
      The setting limit is now called hot_limit
      A wrong word in the manual is corrected
    answer: 3
    why: "Everybody has a settings file with the old name in it. After the update, their tempwatch stops until they change that file. It's a tiny edit for you and a broken program for them, and the first number says so."
    wrong:
      1: "Everything that worked still works, only faster."
      2: "That is new, and °C still works. So it would be 1.5.0."
      4: "Nobody has to change anything. That's a repair, 1.4.3."
    card: version
  - id: copied-token
    scene: "For a month, the token that lets programs control your home was in your public repository. Now you notice it. You delete the line, and you make the repository private. So far, nobody has misused the token."
    ask: "Who can still control your home with it?"
    options:
      - "Anyone who copied it during that month"
      - "Nobody, because the repository is private now"
      - "Nobody, because the line has been deleted"
    answer: 1
    why: "A token works like a key, and it doesn't matter where the copy came from. Programs search GitHub for tokens all the time. So first cancel the token where you got it, and make a new one. Then the copies are worthless, and cleaning up can wait."
    wrong:
      2: "That stops new readers. Those who already have a copy don't need your repository any more."
      3: "It's still in the older versions. And those who have a copy don't need any version."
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
GPL          use it. If you pass it on,
             pass on the code too, on
             the same terms
no licence   look, don't use
```

LinuxCNC, for example, is mostly under the GPL. This is a guide and not legal advice. If money depends on it, ask someone who knows.

[[ask:since-when]]

:::deeper Must you say that an AI wrote it?
Who owns what an AI writes is still unsettled in many countries. In someone else's project, follow its rules about AI. In your own README, one honest sentence is enough.
:::

## Numbers that make a promise

A **release** is a version you stand behind, with a number and a note of what changed.

tempwatch is at version 1.4.2. Those are three separate numbers. For each release you decide which one goes up, and the numbers after it go back to 0. Many projects follow the same rule for this, called **semantic versioning**:

```text
2.0.0  something that worked stops
       working
1.5.0  something is new, and the
       old still works
1.4.3  only repairs
```

Each user sets the temperature limit in their own file, `settings.toml`, with the line `limit = 45`.

[[ask:which-change]]

## Keep secrets out

A **token** is a long password for programs. Passwords and tokens belong in a file of their own that is never published. Write that file's name in `.gitignore`, the list of files that Git must leave alone. Publish an example file with made-up values instead.

[[ask:copied-token]]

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
