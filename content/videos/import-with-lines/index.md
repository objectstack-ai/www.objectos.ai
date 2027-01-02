---
title: One wrong Excel cell, and half the request is missing
description: One row per line, with the record filled in once. Fix a wrong cell on the spot, and each record comes in whole.
hook: One wrong Excel cell. Half the request is missing. Who notices?
status: published
category: business
voice: ai
recordedWith: ObjectOS 19.1.0-next.20261230.1
cover: ./cover.en.jpg
channels:
  - platform: YouTube
    url: https://youtu.be/m3OCvUuYLhg
    published_at: 2027-01-01
duration: 62
video:
  url: https://media.objectos.ai/import-with-lines/en/c5e9aea0d0-1080p.mp4
  width: 1920
  height: 1080
  bytes: 18577820
date: 2026-12-31
updated: 2027-01-01
---

A purchase request has lines, and so does an order. Import them in two files, and a line with a mistake is left out while its request goes in. In this short, one Excel file brings in three purchase requests with their six lines.

## What you will see

- One file with both the requests and their lines
- A check before the import that marks the wrong quantity and names the request and the row
- A request that stays out as a whole if one of its lines is wrong
- The fix made on the spot, then three requests and six lines imported together

## Good to know

- Available from 19.1. A developer sets up once how the columns match the fields. After that, anyone who imports can use it and download the template for it.
- If you import the same record again, the lines in the file replace its old lines. A record with no lines in the file keeps the ones it has.

For a plain list without lines, see [Import an Excel list, and undo it if it's wrong](/en/videos/excel-import/).

## Transcript

One wrong Excel cell. Half the request is missing. Who notices?

Don't import them separately. Put the requests and their lines in one sheet. Here are three requests, with six lines.

Upload it. A developer has already matched the columns for the request, and for its lines.

Check before you import. One quantity is written as a word, and it is marked in red.

If one line is wrong, the whole request stays out. You never get half of it.

Fix it right here, check again, and all six rows are ready.

Click Import. Three requests and six lines, in one go.

Open Packing supplies again. Both lines are there.

ObjectOS. You set the rules. The system follows them.
