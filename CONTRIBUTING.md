# Fixing or adding a lesson

Found a mistake, or a sentence that confused you? That is a good first pull request.

1. Open the file in `lessons/` on GitHub and press the pencil.
2. Make the change and choose **Propose changes**.
3. Open the pull request. The checks run by themselves and say in plain words if something is wrong.

## How a lesson file works

A lesson that uses the example program has `example: tempwatch` at the top. The app then introduces it on the first screen. `scene:` says what has happened and what the reader wants in this lesson.

The part between the `---` lines holds the title, questions, cards and sources. Below it is the text.

| In the text | What it does |
|---|---|
| `## Heading` | Starts a new screen |
| `[[ask:id]]` | Shows that question |
| `[[circuit:and]]` | Shows the circuit you can operate (`and`, `or` or `stopped`) |
| `:::simpler` … `:::` | "Explain it more simply" |
| `:::deeper` … `:::` | "Go deeper". Better: give it a name, such as `:::deeper Stuck in a merge conflict?` |

Questions come in three kinds: options (the normal one), `kind: line`, where the reader taps a line of `code` (add `lang: words` if the lines are sentences), and `kind: explain`, where they write and compare.

`scene:` on a question gives its situation. It is shown above the question, in normal text.

`answer: 2` means the second option. The app shuffles them, so don't write "the first one" in an explanation.

**Never change or reuse an `id`.** People's saved progress depends on it.

## What makes a good lesson

- One idea, and a question before the explanation.
- A situation first: what is the program or machine for, what has happened, and what does the reader want? A question must make sense to somebody who opens it cold.
- Wrong options that a sensible person might choose, and a right one that isn't the longest every time.
- An honest picture of AI. Today's agents rarely make beginner's mistakes, and they find faults better than most readers. If an AI does something wrong in a task, let it be a kind that is documented: a guess where the request had a gap, a limit it stepped over, or a fact it couldn't know.
- Claims about LinuxCNC that you have run or can link to.
- Nothing that asks the reader to test on a real machine.

## Starting checks and final checks

- A starting check has `before:`, one or more questions about experience. Common sense solves many tasks, so these questions protect a lesson from being skipped by someone who has never done the thing. `new:` lists the lessons that can't be skipped after that answer.
- In both kinds, people have read nothing before the task. The `scene` says what the program is for, what has happened and what each special word means. Don't count on them knowing tempwatch.
- A task with code has `read:`, a list of what its parts mean, including every name that the code makes up. Explain the language there, but not the answer.
- A starting check has two tasks for each lesson, `level: 1` and a harder `level: 2`. Only two right answers that the reader was sure about put a lesson aside.
- Every task in a final check names its `lesson`, so that the app can suggest it again.
- Write the right option so that it isn't the longest or the most careful one. The checks stop you if that happens too often.
- A "Say it yourself" question lists its `points`, so that people compare their answer point by point.
- Say what the reader has covered, and not that they can do it. Only missions are about doing.
