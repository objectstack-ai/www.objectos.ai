---
title: Approvals by amount
description: The manager approves first. Anything over 10,000 also goes to finance.
hook: How much is it, and who should approve it?
status: published
category: build
recordedWith: ObjectOS 19.0.0
voice: ai
cover: ./cover.en.jpg
channels:
  - platform: YouTube
    url: https://youtu.be/QlNVyeRVXmU
    published_at: 2026-12-31
date: 2026-12-24
updated: 2027-01-01
duration: 57
video:
  url: https://media.objectos.ai/build-approval/en/f427cd9a59-1080p.mp4
  width: 1920
  height: 1080
  bytes: 17161470
---

Sending every small request to a director wastes time. Letting a large one through unchecked is worse. In this lesson the amount decides who approves.

## What you will see

- Insert an approval step, and pick the approver by role: Manager or Position
- Add a decision that sends larger amounts to finance as well
- Turn on Exclude Submitter, so nobody approves their own request
- Give approval and rejection their own paths, and let the status update itself

## If you follow along

Approvers can often read requests but not edit them. The flow is what changes the status, so let it run as the system: open the flow's Source tab, add the line `"runAs": "system"` and save. Without it, Approve ends in an error for anyone who cannot edit requests.

The first step looks for the submitter's manager, so fill in each person's manager in their user profile first.

## Transcript

How much is it, and who should approve it? Draw the rule once.

The manager goes first. Choose Manager as the approver, and the flow still works when the manager changes.

Now add a decision. Anything over ten thousand also goes to finance.

Turn on Exclude Submitter, and nobody can approve their own request.

The status follows. If it passes, it becomes Approved. If it is rejected, it goes back to Draft.

Try one for forty-eight thousand. The manager approves, and it goes on to finance.

Next lesson: who can see it, and who can change it.

ObjectOS. You set the rules. The system follows them.
