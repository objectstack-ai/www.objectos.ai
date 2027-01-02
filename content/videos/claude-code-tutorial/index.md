---
title: Build a small app with Claude Code
description: Say what you need, let Claude Code write the definition, and open the app in your browser once it validates. The example is an equipment loan tracker.
hook: Can a few sentences become an app you can use?
status: published
category: build
voice: ai
recordedWith: ObjectStack 19.0.0, Claude Code 2.1.358
cover: ./cover.en.jpg
channels:
  - platform: YouTube
    url: https://youtu.be/xffKABCaTdQ
    published_at: 2027-01-01
duration: 111
video:
  url: https://media.objectos.ai/claude-code-tutorial/en/ae84ee5963-1080p.mp4
  width: 1920
  height: 1080
  bytes: 34477472
date: 2026-12-24
updated: 2027-01-01
---

The office projector is out on loan. Who has it? In this tutorial Claude Code builds an equipment loan tracker, from creating the project to opening it in the browser, with one change of mind on the way. The film is short, and you can follow the steps below yourself.

## Follow along

Create the project first. You need Node.js 22 or later, pnpm, and Claude Code installed.

```bash
npm create objectstack@latest device-loans -- --template blank --locale en
cd device-loans
claude
```

Creating the project also gives Claude Code a set of ObjectStack skills, in `.claude/skills/`. Then tell it what you need. This is the request in the film:

> Build me an equipment loan tracker. Devices have a name, a code, a category (laptop, projector, camera, other) and a status (available, on loan, in repair). A loan links to one device and records the borrower, the loan date, the due date and the return date. Add a Return button on loans: show it only until the device is returned, and have it fill in today as the return date. Devices need a list, and a board with a column for each status. Put them at the top of the menu, with a few sample records. When you are done, run pnpm run validate.

When it has finished, start the app and open the address the terminal shows:

```bash
pnpm run dev
```

After a first try, a device that has been lent still says Available. So go back and add:

> After I lend a device, it still says Available. Make it automatic: creating a loan sets the device to On loan, and Return sets it back to Available. Run the checks again when you are done.

## Good to know

- The recording is real. Claude Code took 2 minutes 9 seconds for the first version and 1 minute 6 seconds for the change. Both parts are sped up in the film. The model is Claude Sonnet 5.6.
- The code comes out a little different each time. When validation fails, Claude Code follows the message, makes the change and runs it again.
- At this point only the admin can use the app. For colleagues, have Claude Code add a permission set, then assign it to them. Claude Code says so in the film too.
- "Today" on the Return button is the date in UTC. Claude Code points that out in the film as well.

Voice-over is AI-generated. The companies, people and data shown are fictional.

## How ObjectStack and ObjectOS fit together

ObjectStack is the open protocol and the open-source runtime. To run it, the ObjectStack repository ships ObjectOS Community (the `ghcr.io/objectstack-ai/objectstack` image, `os start` and the Console), free to host yourself. ObjectOS Cloud is the managed version. ObjectOS Enterprise is the self-managed version under a license.

## Transcript

Can a few sentences become an app you can use? Let's try it with Claude Code, and keep track of the projector somebody borrowed.

First, create the project. One command. It installs what you need, and gives Claude Code a set of skills with the rules of ObjectStack.

Open Claude Code and say what you want. Two tables, a Return button, a board, and some sample data.

It reads the skills, then it writes. This part is sped up. It really took a little over two minutes.

What it writes is not a pile of pages. It is a definition: which fields there are, and when the button shows. A few lines, and you have read it.

Then comes validation. When something is wrong, it says where, and how to fix it. Claude Code makes the change, and it passes.

Start it, and open it in the browser. There is the device list, and there is the board.

Open a loan record, and click Return. The date is filled in, and the button is gone.

But lend a device, and it still says Available. So go back and add one sentence: lending sets it to On loan, returning sets it back.

It adds one rule, in one new file. One look, and you know what changed.

Lend one again, and the device goes to On loan by itself. Click Return, and it is Available again.

ObjectStack. You say it. AI writes it. You approve it.
