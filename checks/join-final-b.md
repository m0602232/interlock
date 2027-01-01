---
id: join-final-b
kind: check
title: Check yourself, a week later
minutes: 8
questions:
  - id: door
    ask: The door sensor gives "open", "closed", or nothing if its cable breaks. What is wrong with this?
    code: |
      def may_start(door):
          if door == "open":
              return False
          return True
    options: ["With a broken cable, the machine may start", "With an open door, the machine may start", "With a closed door, the machine can't start"]
    answer: 1
    why: Everything except "open" is allowed, and that includes silence. Ask for "closed" instead, and refuse all else.
  - id: retries
    kind: line
    ask: You asked for clearer messages. Tap the line you would question.
    lang: diff
    code: |2
       def connect(address):
      -    print("error")
      +    print("No answer from", address)
      -    wait(seconds=30)
      +    wait(seconds=1)
           return try_again(address)
    answer: [4, 5]
    why: The message is what you asked for. The shorter wait is another matter, and could flood a device that is already in trouble.
  - id: passes-anyway
    ask: A new test passes. You take the fix out, and it still passes. What have you learned?
    options: ["The test doesn't test the fix", "The fix wasn't needed in the first place", "The fix wasn't taken out properly"]
    answer: 1
    why: The fault may still be real, but this test can't see it. Write one that fails without the fix.
  - id: breaking
    ask: Your tool stops supporting an old file format. It is at 3.1.4. What is the next version?
    options: ["4.0.0", "3.2.0", "3.1.5"]
    answer: 1
    why: Someone's files stop working, so the first number goes up.
  - id: dormant
    ask: You need a library and find three candidates. Which would you rather depend on?
    options: ["300 stars, issues answered last week, runs tests by itself", "12,000 stars, last commit three years ago, 400 open issues", "40 stars, brand new, written by an AI over a weekend"]
    answer: 1
    why: You will need someone to be there. Popularity in the past doesn't fix tomorrow's problem.
---
## What stayed with you?

Five new tasks, a week later. Don't use AI or look back. This is the real test of whether the lessons work for you.
