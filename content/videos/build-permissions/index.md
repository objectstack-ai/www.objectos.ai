---
title: Who can see it, who can change it
description: 'Control the agreed price with permission sets: one request, two people, two different views.'
hook: Should everyone see the price you agreed?
status: published
category: build
voice: ai
recordedWith: ObjectOS 19.0.0
cover: ./cover.en.jpg
channels: []
duration: 65
video:
  url: https://media.objectos.ai/build-permissions/en/46eeb07669-2160p.mp4
  width: 3840
  height: 2160
  bytes: 58176529
date: 2026-12-24
---

The price agreed with a supplier is sensitive. This lesson sets up two kinds of access, buyer and requester, and opens the same request from both accounts to compare. Before you start, the purchase request gets an Agreed price field, added the same way as in lesson 1.

## What you will see

- A new Requester permission set (Buyer is made the same way)
- Create, read, edit and delete, ticked in a grid
- Agreed price hidden, then Status locked
- The same request opened from two accounts

## If you follow along

By default a flow changes records with the rights of the person who set it off. Once requesters can no longer edit Status, the approval flow from lesson 4 has to run as the system. Otherwise its first step is refused as soon as a requester sends a request. Open the flow, go to Source, add the line `"runAs": "system",` under `"type"`, and save. In the film this was done beforehand.

## Transcript

Should everyone see the price you agreed?

First, add an Agreed price field to the purchase request.

Create a permission set called Requester.

Each row is a table, each column is an action. Requesters can create requests, but not delete them. Suppliers are view only.

Then hide a single field: the agreed price.

Lock the status too. A request gets approved only through the approval flow.

Now assign the set to Mia.

The buyer opens a request and sees the agreed price. The requester opens the same one, and the field is not there.

Next lesson: undo a bad change.

ObjectOS. You set the rules. The system follows them.
