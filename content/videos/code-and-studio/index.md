---
title: Edit on screen, the code follows
description: Change the app in Studio and pull the edits into your source. Change the code and push it to the app. Edits on both sides merge.
hook: Edited on screen. What about the source code?
status: published
category: build
voice: ai
recordedWith: ObjectStack development build before 19.1.0 (2026-12-29), checked against 19.1.0
cover: ./cover.en.jpg
channels:
  - platform: YouTube
    url: https://youtu.be/loHxvIzLL18
    published_at: 2027-01-01
duration: 113
video:
  url: https://media.objectos.ai/code-and-studio/en/dbec5993b6-1080p.mp4
  width: 1920
  height: 1080
  bytes: 37938990
date: 2026-12-30
updated: 2027-01-01
---

AI wrote the app, and its files are in your repository. Then a colleague adds a field and renames a column on screen. Is the source now out of date? This film takes an equipment repair app there and back: push it to a server, edit it in Studio, and pull the edits into the source.

## What you will see

- One command sends the project files to a server, and the app works right away
- In Studio: a new field, a changed list, one more number on the dashboard
- The edits pulled back into the source: only the edited lines change, and comments stay
- Edits on both sides merged; where both changed the same place, Git marks let a person decide
- A push that would lose data stops and says why

## The two commands

`os push` and `os pull` are available since ObjectStack 19.1.0. Create a project with `npm create objectstack@latest`.

The app in the film is in `packages/com.acme.repair/`, and its manifest says `syncable: true`. Send it to a server:

```bash
os push com.acme.repair --url http://localhost:3000 --token osk_…
```

Pull the edits made in Studio, then look at them with `git diff`:

```bash
os pull com.acme.repair --url http://localhost:3000 --token osk_…
```

Create the key on the server, in the Account app, under Developer, API Keys. It has to belong to a person who may change metadata.

## Good to know

- Objects, list views, datasets, reports, dashboards, pages, flows, the menu, permission sets, positions and translations can go both ways, and so can the short scripts of hooks and actions.
- Jobs, connectors and the like belong in another package, and a flow may not have a script step that calls your own code. Both commands stop while the package holds one of these, and say where it is.
- When both sides changed the same place, the file keeps both versions. Most of the time you want to put the two changes together, not to keep one side. Then delete the marks and push again.
- Pushing to another server moves the app. The business data stays where it is.

For the full rules, such as where each file goes and how conflicts are settled, see [Syncable packages](https://objectstack.ai/docs/deployment/syncable-packages) in the product docs.

If you built an app on screen and want developers to take it further, see [Built with clicks, ready for developers](/en/videos/build-as-code/).

## Transcript

Edit on screen, and the code follows. Edit in code, and the screen follows.

This is an equipment repair app. AI wrote it as plain files: objects, views, reports, and dashboards.

One command sends it to a server. First it lists what will change, then it publishes everything together.

The app works right away, with menus, lists, and live numbers.

Now a person makes a change. Open Studio, add a field, and save.

Put the new field in the list, next to the others. Then give a column a new name.

Add one more number to the dashboard, with no code at all.

Back in the app, the people who use it see it right away.

And the source code? One command pulls the changes back. Only the edited lines change, and your comments are still there.

AI keeps writing the files while someone edits in Studio. Changes in different places merge on their own.

Both changed the same place? The file keeps both versions, in the Git marks you know, and you decide.

If a change would lose data, the push stops, and tells you why.

Need to move? Change the address and push again. On another server, it is the same app.

Write it in code, edit it in Studio. It is always the same app.
