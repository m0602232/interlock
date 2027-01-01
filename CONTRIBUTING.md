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

Questions come in three kinds: options (the normal one), `kind: line`, where the reader taps a line of `code` (add `lang: words` if the lines are sentences), and `kind: explain`, where they write and compare. For a small table of facts above the options, use `code` with `lang: table`, at most 39 characters a line.

`scene:` on a question gives its situation. It is shown above the question, in normal text.

`answer: 2` means the second option. The app shuffles them, so don't write "the first one" in an explanation.

**Never change or reuse an `id`.** People's saved progress depends on it.

## What makes a good lesson

- One idea, and a question before the explanation.
- A situation first: what is the program or machine for, what has happened, and what does the reader want? A question must make sense to somebody who opens it cold.
- An honest picture of AI. Today's agents rarely make beginner's mistakes, and they find faults better than most readers. If an AI does something wrong in a task, let it be a kind that is documented: a guess where the request had a gap, a limit it stepped over, or a fact it couldn't know.
- Claims about LinuxCNC that you have run or can link to.
- Nothing that asks the reader to test on a real machine.

## What makes a good question

A question is there to make people think, and not to hear them agree. Most bad questions are advice with a question mark.

1. **Everything is on the screen.** What can the program measure? What can it switch? What is the rule, and what does the person want? If one of these is missing, nobody can work out the answer.
2. **Ask what happens.** "What does the pump do now?" can be worked out. "What do you do?" can be guessed, because one option always sounds wise. The checks refuse that kind.
3. **Cover the situation and read only the options.** If you can still pick the right one, rewrite it.
4. **Each wrong option is a real misunderstanding.** Say in `wrong:` what that person overlooked, and point to the place. The checks ask for it.
5. **The answer leads to the lesson.** People see first that the pump runs dry, and then read how to prevent it.
6. **Run it.** If a question shows code or tells a story with Git, play it through and see that the answer is true.

## Starting checks and final checks

- All tasks of a check are about one program, named in `example:`. It is introduced before the first task, with a picture of what goes in, what is decided and what comes out. People learn one system, and not five.

- A starting check has `before:`, one or more questions about experience. Common sense solves many tasks, so these questions protect a lesson from being skipped by someone who has never done the thing. `new:` lists the lessons that can't be skipped after that answer.
- In both kinds, people have read nothing but that introduction. The `scene` says what has happened and what each special word means. Don't count on them knowing tempwatch.
- A task with code has `read:`, a list of what its parts mean, including every name that the code makes up. Explain the language there, but not the answer.
- A starting check has two tasks for each lesson, `level: 1` and a harder `level: 2`. Only two right answers that the reader was sure about put a lesson aside.
- Every task in a final check names its `lesson`, so that the app can suggest it again.
- Write the right option so that it isn't the longest or the most careful one. The checks stop you if that happens too often.
- A "Say it yourself" question lists its `points`, so that people compare their answer point by point.
- Say what the reader has covered, and not that they can do it. Only missions are about doing.
