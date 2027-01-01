---
id: verify
title: Have the AI prove its work
short: Checking
minutes: 11
example: tempwatch
scene: "When the sensor cable came loose, tempwatch said OK although the temperature was missing. You asked an AI agent to make it print NO READING instead. The agent says it's done. You haven't read its code. How do you decide whether to accept it?"
can: have an AI prove its work, and check the part that only you can see
yours:
  machine: For anything that moves, you are the last test. Simulate it, then run it without motor power, then slowly.
  sensor: Pull the real cable once. What the sensor then sends is a fact that no AI can look up in your files.
  tool: Ask a friend to use it without help. What confuses them isn't a fault in the code, so no test shows it.
questions:
  - id: only-you
    kind: line
    ask: "The agent can find out four of these things by itself. Tap the one that it can't."
    lang: "words"
    code: |
      Whether the old tests still pass
      Whether a temperature of 0 still gives OK
      Whether 45 degrees is a good limit
      Whether the new test fails on the old code
      Whether it changed anything that you didn't ask for
    answer: 3
    why: "A good limit depends on the parts in your cabinet, and that isn't written in any file. The agent can help you to read their data sheets, but you must say which parts they are."
    wrong:
      2: "It can try that in a second."
      4: "It can run the test on the old code. You may ask it to show you."
      5: "It can compare the two versions, and it should tell you."
    card: only-you
  - id: two-tests
    lang: table
    scene: "The agent has repaired the missing reading. It shows you two tests, and runs both on the old and on the new program."
    ask: "What do the two tests tell you together?"
    code: |2
                           old     new
      empty → NO READING   fails   passes
      38.5  → OK           passes  passes
    options:
      - "The fault is gone, and a normal reading still works"
      - "The fault is gone, and the second test is useless"
      - "Nothing yet, because one test failed"
    answer: 1
    why: "The first test fails only on the old program, so it really notices the fault. The second passes on both, and that shows that something which worked still does. You need both kinds."
    wrong:
      2: "A repair can break something else. The second test watches over that."
      3: "It failed on the old program, and that's where the fault was. That failure is good news."
    card: red-first
  - id: which-run
    scene: "A second agent has read the change. It says: \"If the limit is missing in the settings file, tempwatch stops with an error.\" The first agent says that this can't happen. The settings file contains one line: `limit = 45`."
    ask: "Which trial shows who is right?"
    options:
      - "Delete that line, and start tempwatch"
      - "Change the line to `limit = 0`, and start tempwatch"
      - "Run all the tests again, and count the failures"
    answer: 1
    why: "The claim is about a missing limit, so the trial must have a missing limit. The result settles it, however well each of them explains. You can also ask the second agent to do the trial and show you what it printed."
    wrong:
      2: "Then there is a limit, namely 0. The claim is about a file without one."
      3: "The tests passed before. If none of them leaves out the limit, they pass whoever is right."
    card: settle
  - id: own-decision
    kind: line
    scene: "This is the agent's report. All of it is true, and the work is good."
    ask: "One line tells you about a decision that you never made. Tap it."
    lang: "words"
    code: |
      An empty temperature now prints NO READING
      A temperature such as abc also prints NO READING
      All 5 tests pass, and the new one fails on the old code
      I tried empty, -5, 0, 45 and 46
      I changed tempwatch.py and its tests, and nothing else
    answer: 2
    why: "You only spoke about empty readings. Letters instead of a number may mean a broken sensor, and you may want another message for that. The agent's choice is sensible, and it told you. But it is your machine, so you decide."
    wrong:
      1: "That's what you asked for."
      3: "That tells you how it was checked. It decides nothing."
      4: "Those are trials, and not a change in the program."
      5: "Good to know, and just as you wanted."
    card: own-decision
  - id: own-words
    kind: explain
    scene: "An agent has changed the program that watches your machine. It says: \"Done. All tests pass.\""
    ask: "What do you ask the agent to show you, and what do you do yourself?"
    model: I ask it to show that the new test fails on the old code, and to try unusual values. I ask what it decided for me, and what it couldn't test. I read that list and compare it with what I wanted. Then I try it with the real sensor, because the agent can't.
    points:
      - "The agent shows proof, and doesn't only say that it's done"
      - "You compare its decisions with what you wanted"
      - "You try it on the real thing"
    card: three-jobs
cards:
  - id: only-you
    front: "AI agents are good at finding faults in code. Which kind of mistake can they still not see?"
    back: "One that isn't in the files: a wrong fact about your machine, or a wish that you never mentioned."
  - id: red-first
    front: "An AI agent repairs a fault and adds a test. Why do you ask it to run that test on the old code too?"
    back: "There the test must fail. That proves that it notices the fault."
  - id: settle
    front: "One AI agent says that a program stops when a file is empty. Another says that it doesn't. How do you find out without reading the code?"
    back: "Start the program with an empty file. The trial must contain exactly what the claim is about."
  - id: own-decision
    front: "An AI agent reports that everything works. What do you look for in its report, besides the tests?"
    back: "The decisions it made for you, and what it couldn't test. Passing tests only show that the program does what the agent thought you wanted."
  - id: three-jobs
    front: "When an AI writes the code and tests it, what is left for you?"
    back: "Saying what you want, deciding, and trying it in the real world."
sources:
  - https://arxiv.org/abs/2610.13668
  - https://arxiv.org/abs/2605.29442
  - https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/
---
## Who finds more mistakes?

Today's AI agents are good at finding faults in code. They read all of it, they don't get tired, and they can try a hundred cases while you try two. In [a study from 2026](https://arxiv.org/abs/2610.13668), the best AI reviewer found about 7 of 10 bugs that people had found in real projects. That is a lot, and it isn't all of them.

So don't compete with the agent at reading code. Use it for that, and use a second one where a mistake would cost you something. Your part is what it can't know.

[[ask:only-you]]

:::deeper Is passing the tests enough?
Passing tests isn't the same as being wanted. In [another study from 2026](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/), owners of well-known projects looked at AI changes that had passed the automatic tests. They would have refused about half of them. They were strict with people too: of changes that had already been accepted, they would have refused about a third. AI tools improve quickly, so such numbers get old. The difference between "it works" and "it's what we want" doesn't.
:::

## Ask for proof

A good agent tests its work without being told. Even so, ask to see it. You can send this with any job:

```prompt
Before you tell me that you're done:
1. Run all the tests, and show me the result.
2. Run the new test on the old code too. It should fail there.
3. Try the values that could go wrong: none, zero, below zero, exactly the limit, and nonsense.
4. Tell me what you decided for me, and what you changed that I didn't ask for.
5. Tell me what you couldn't test, and what I must check myself.
```

Points 4 and 5 are the ones to read slowly.

[[ask:two-tests]]

## A second pair of eyes

An agent that hasn't seen the first conversation makes a good reviewer, because it doesn't share the first one's assumptions. Reviewers also raise false alarms, so ask for an example of each fault. Open a new session, and send this:

```prompt
Another agent made the latest change in this project. My request was: an empty temperature must print NO READING, and nothing else may change.
Look for faults. For each one, show me an example that makes it happen. Don't change anything.
```

[[ask:which-run]]

## Read the report

When agents disappoint people, it is often not because of a mistake in the code. They fill a gap in the request with their own guess, or they step over a limit that was set. So read what the agent did with your request.

[[ask:own-decision]]

## How much is enough?

It depends on what a mistake would cost:

```text
only you use it  try it once, on a
                 copy of your files
others use it    proof, and a second
                 agent as reviewer
it could hurt    all of that, then
or burn          slow tests on the
                 real thing, by you
```

A copy matters even for a small private tool, because one that renames or sorts files can also spoil them. With a machine, keep the space clear, leave out the workpiece, and keep a hand on the emergency stop.

:::simpler
Think of a skilled electrician who has worked in your house. You don't check every joint. You ask for the measurements, you see that the right lamps are on the right switches, and you press the test button yourself.
:::

## Say it yourself

[[ask:own-words]]
