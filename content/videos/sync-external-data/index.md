---
title: "Keep data from another system in sync"
description: "Three steps and no code. Warehouse stock is copied on a schedule, read only, with every run on record."
hook: "Still copying the warehouse stock list by hand every day?"
status: draft
category: build
voice: ai
channels: []
---

Purchasing needs to see stock levels, but the stock lives in the warehouse database. Someone ends up exporting and importing it every day. This short sets up a sync in three steps, and after that it runs by itself.

## What you will see

- One external table picked in Studio, with no code
- Your choice of columns, names and schedule
- A quantity that changes in the warehouse, then here
- A record of every run: how many read, how many changed

## Good to know

- Available from 19.1. The source can be a connected database, or a web service a developer has connected.
- The source table needs a column that identifies each record and one that holds the time of the last change, so each run reads only what changed.
- Synced records are read only. Changes are made in the source system.

If you only want to look at the external table without copying it, choose to view it directly instead.

## Transcript

Still copying the warehouse stock list by hand every day?

In Studio, add a new table and choose to sync external data.

Step one. Pick the warehouse database, then the stock table.

Step two. Check the columns, and give them names people know.

Step three. Choose how often it runs. Here, every fifteen minutes.

Click Create, and all five items are in.

The warehouse ships some cartons. Three hundred and twenty becomes one hundred and eighty. After the next sync, it is one hundred and eighty here too.

Every run shows how many records it read and how many it changed.

Here, the records are read only. To change one, change it in the warehouse database.

ObjectOS. You set the rules. The system follows them.
