---
id: publish
title: Share it so others can use it
short: Publishing
minutes: 7
can: publish a project with a licence, a version and no secrets
yours:
  machine: A machine setup is worth sharing too. Say which machine it's for, and that others must check every limit.
  sensor: If it's for Home Assistant or ESPHome, look at how their own projects are laid out, and follow that.
  tool: Publish early and small. A tool that does one thing with a clear README beats a big one without.
questions:
  - id: no-licence
    ask: You find just the code you need in a public repository. It has no licence. May you build it into your own published tool?
    options:
      - No, not without permission from the author
      - Yes, if I name the author and link to the original
      - Yes, since the author chose to make it public
    answer: 1
    why: Being able to read something doesn't give you the right to reuse it. Without a licence the author keeps all rights. Open an issue and ask for one. Many have just forgotten.
    card: no-licence
  - id: gpl
    ask: You copy a function from a GPL-3.0 project into your tool, which you planned to publish under MIT. What is the clean solution?
    options:
      - Publish the combined tool under GPL-3.0
      - Keep MIT, and name the source in the README
      - Keep MIT, and have an AI reword the function
    answer: 1
    why: The GPL lets you use the code if what you publish with it is also under the GPL. Credit doesn't change that, and a reworded copy is still based on the original. You can also write your own, or ask the author.
    card: gpl
  - id: version
    ask: tempwatch is at 1.4.2. You rename the setting limit to hot_limit, so old settings files stop working. What is the next version?
    options:
      - 2.0.0
      - 1.5.0
      - 1.4.3
    answer: 1
    why: Many projects number versions as breaking, new, fixed. People's files stop working, so the first number goes up, however small the edit was.
    card: version
  - id: leaked
    ask: You find your home automation's access token in a commit from last month. The repository is public. What comes first?
    options:
      - Cancel that token, and create a new one
      - Delete the line, and commit the change
      - Make the repository private
    answer: 1
    why: Programs search GitHub for secrets all the time, so assume that someone has it. Cancelling makes the copy worthless. Cleaning up can wait a few minutes.
    wrong:
      2: The old commit still shows it to anyone who looks at the history.
      3: That stops new readers, but not someone who already copied it.
    card: leaked
  - id: own-words
    kind: explain
    ask: Write the first three sentences of a README for tempwatch.
    model: '"tempwatch reads temperatures from a file and warns when a workshop gets too hot. You need Python 3.11 or newer and nothing else. It is not a fire alarm: if the computer stops, so do the warnings." It says what it does, what you need, and where its limits are.'
    card: readme
cards:
  - id: no-licence
    front: Public code without a licence. May you reuse it?
    back: No. Ask the author to add one.
  - id: gpl
    front: What does the GPL ask of you, if you publish a program that contains GPL code?
    back: To publish the whole program's source under the GPL too.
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
## Public is not the same as free to use

[[ask:no-licence]]

## Licences in one minute

```text
MIT, Apache  use it, keep my notice
GPL          use it, and share what you
             publish on the same terms
no licence   look, don't use
```

LinuxCNC, for example, is mostly under the GPL. This is a guide and not legal advice. If money depends on it, ask someone who knows.

[[ask:gpl]]

:::deeper
Who owns what an AI writes is still unsettled in many countries. Some projects want you to say when you used AI, and some refuse such code. Look for an AI policy in the project's CONTRIBUTING file before you start. In your own README, one honest sentence is enough.
:::

## Numbers that make a promise

A **release** is a version you stand behind, with a number and a note of what changed.

[[ask:version]]

:::simpler
The last number says "safe to update". The middle one says "there is something new". The first one says "read the notes before you update".
:::

## Keep secrets out

Passwords and tokens belong in a file that Git ignores. List that file in `.gitignore`, and publish an example with made-up values.

[[ask:leaked]]

## Where people will find it

```text
GitHub release  files of any kind
PyPI            Python tools
HACS            Home Assistant add-ons
forums          your first users
```

Start with GitHub. Add the others when somebody asks for them.

## Say it yourself

[[ask:own-words]]
