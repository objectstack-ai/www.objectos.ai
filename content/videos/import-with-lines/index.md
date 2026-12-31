---
title: "Import records and their lines from one Excel file"
description: "One row per line, with the record filled in once. Fix a wrong cell on the spot, and each record comes in whole."
hook: "One request, several lines. Do you still import them separately?"
status: draft
category: business
voice: ai
channels: []
---

A purchase request has lines, and so does an order. Importing them used to take two files and some careful matching. In this short, one Excel file brings in three purchase requests with their six lines.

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

One request, several lines. Do you still import them separately?

This Excel sheet has three purchase requests and six lines. Each request's details are filled in once, on its first row.

Upload it. A developer has already matched the columns for the request and for its lines.

Check before you import. One quantity is written as a word, and it is marked in red.

If one line is wrong, the whole request stays out. You never get half of it.

Fix it right here, check again, and all six rows are ready.

Click Import. Three requests and six lines, in one go.

Open one of them, and its two lines are right there.

ObjectOS. You set the rules. The system follows them.
