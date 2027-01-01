# Fixing or adding a lesson

Found a mistake, or a sentence that confused you? That is a good first pull request.

1. Open the file in `lessons/` on GitHub and press the pencil.
2. Make the change and choose **Propose changes**.
3. Open the pull request. The checks run by themselves and say in plain words if something is wrong.

## How a lesson file works

The part between the `---` lines holds the title, questions, cards and sources. Below it is the text.

| In the text | What it does |
|---|---|
| `## Heading` | Starts a new screen |
| `[[ask:id]]` | Shows that question |
| `[[circuit:and]]` | Shows the circuit you can operate (`and`, `or` or `stopped`) |
| `:::simpler` … `:::` | "Explain it more simply" |
| `:::deeper` … `:::` | "Go deeper" |

Questions come in three kinds: options (the normal one), `kind: line`, where the reader taps a line of `code`, and `kind: explain`, where they write and compare.

`answer: 2` means the second option. The app shuffles them, so don't write "the first one" in an explanation.

**Never change or reuse an `id`.** People's saved progress depends on it.

## What makes a good lesson

- One idea, and a question before the explanation.
- Wrong options that a sensible person might choose, and a right one that isn't the longest every time.
- Claims about LinuxCNC that you have run or can link to.
- Nothing that asks the reader to test on a real machine.
