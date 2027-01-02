---
title: Stop copying stock levels by hand
description: 'Once the database is connected: three steps, no code. Warehouse stock is copied on a schedule, read only, with every run on record.'
hook: The list says 300. The warehouse has 100. Which is right?
status: published
category: build
voice: ai
recordedWith: ObjectOS 19.1.0-next.20261230.1
cover: ./cover.en.jpg
channels:
  - platform: YouTube
    url: https://youtu.be/Pg1W__RK8YA
    published_at: 2027-01-01
duration: 69
video:
  url: https://media.objectos.ai/sync-external-data/en/2f0962964f-1080p.mp4
  width: 1920
  height: 1080
  bytes: 18636927
date: 2026-12-31
updated: 2027-01-01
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

The list says three hundred. The warehouse has one hundred. Which is right?

Make them match automatically, in three steps. In Studio, add a new table and choose to sync external data.

Step one. Pick the warehouse database, then the stock table.

Step two. Check the columns, and give them names people know.

Step three. Choose how often it runs. Here, every fifteen minutes.

Click Create. All five items are in, and cartons show one hundred.

The warehouse ships more cartons. Only forty are left. After the next run, it says forty here too.

Every run shows how many records it read, and how many it changed.

Here, the records are read only. To change one, change it in the warehouse database.

ObjectOS. You set the rules. The system follows them.
