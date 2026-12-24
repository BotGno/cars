---
name: no-excuses
description: "Find comments that stand in for real work (TODO, workaround, 'in a real app this would...') and do the work instead. Use before saying a code change is done, or when the user types /no-excuses."
---

# No excuses

A comment that admits something is missing, faked or worked around is unfinished work. Fix the code, then the comment can go.

## 1. Find them

Check the files the user names. Otherwise check what changed: `git diff origin/main` plus new files from `git status`.

Read every comment in scope, don't only search for keywords. Look for ones that:

- promise later work: "TODO", "for now", "temporary"
- admit it's fake: "in a real app", "placeholder", "simplified"
- explain a workaround for a bug in our own code
- keep old code around by commenting it out

Also look for the same thing without a comment: empty functions, `catch` blocks that hide the error, buttons that do nothing, made-up data shown as real.

## 2. Fix each one

- Small fix: do it properly, then delete the comment.
- Needs a new feature or a decision: don't build it. Leave the comment and report it as not done.
- Dead code: delete it.

Never delete a comment just to pass this check. That hides the problem.

## 3. Leave these alone

- Comments that explain why the code is the way it is.
- `TODO(teach):` blanks from teacher mode. The user fills those in, never you.
- Workarounds for things we can't change, like a browser bug. The comment must name the cause.
- Anything `CLAUDE.md` says is there on purpose, like the old model cards in `index.html` and the demo login.

## 4. Report

Check the work the way `CLAUDE.md` says. Then tell the user in plain words what you fixed and what still isn't done, with file and line. If anything is left, don't call the change done.
