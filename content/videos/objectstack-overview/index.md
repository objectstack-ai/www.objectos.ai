---
title: 'ObjectStack: one definition, a whole application'
description: Objects, views, flows and permissions in one typed definition, and a runtime that runs it as an app. People and agents work under the same rules.
hook: AI can write your business software. Would you run it?
status: published
category: build
voice: ai
recordedWith: ObjectStack 19.0.0
cover: ./cover.en.jpg
channels:
  - platform: YouTube
    url: https://youtu.be/_ur5pO6x9cQ
    published_at: 2026-12-31
duration: 106
video:
  url: https://media.objectos.ai/objectstack-overview/en/afc2acca00-1080p.mp4
  width: 1920
  height: 1080
  bytes: 34893468
date: 2026-12-24
updated: 2027-01-01
---

Let an AI write business software in an empty repository, and the faster it writes, the more code somebody has to review. ObjectStack works differently: the AI writes a typed definition, and the runtime runs it. This film walks through a sample app, from one object with three fields to screens, flows, approvals and what an agent may do.

## What you will see

- One object with three fields, in your own repository
- The runtime started, with a Console, a REST API and an MCP server
- The same tasks as a grid, a board, a calendar and a Gantt chart
- A large budget sent for approval by its amount, with a record of who asked and who approved
- The same MCP call twice: an admin's key writes the record, a read-only key is refused

The MCP calls in the film are sent by a script, with no model behind them. The answers, the refusal included, are what the runtime returned.

## Try it

```bash
npm create objectstack@latest
```

The sample app is in the [ObjectStack repository](https://github.com/objectstack-ai/objectstack), under `examples/app-showcase`.

## How ObjectStack and ObjectOS fit together

ObjectStack is the open protocol and the open-source runtime. To run it, the ObjectStack repository ships ObjectOS Community (the `ghcr.io/objectstack-ai/objectstack` image, `os start` and the Console), free to host yourself. ObjectOS Cloud is the managed version. ObjectOS Enterprise is the self-managed version under a license.

Voice-over is AI-generated. The companies, people and data shown are fictional.

## Transcript

AI can write your business software. Would you run it? Point an agent at an empty repo, and you get a one-off codebase. Give it a vocabulary instead: objects, views, flows, permissions.

This is a team. One object, three fields, typed, in your own repository.

Start the runtime, and it is already an app, with a REST API and an MCP server.

The same tasks as a grid, a board, a calendar, a Gantt chart. Views are declared, not coded page by page.

Dashboards too: metrics and charts, bound to live data.

Prefer clicking? Studio opens the same definition.

Automation is a graph. A large budget goes to a manager first, then, above five hundred thousand, to an executive.

Requests wait in one queue. Open one, and decide. Who asked and who approved is on record.

Agents are users too. Create a record over MCP, the way an agent would, and the runtime writes down who did it.

Send the same call with a read-only key, and the runtime refuses. An agent can do what its person can do, and no more.

AI writes it. The runtime runs it. Agents operate it. You own it. That definition is your business ontology. The ontology is the software.
