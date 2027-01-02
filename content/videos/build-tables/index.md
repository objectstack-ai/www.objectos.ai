---
title: Build the three tables
description: Create a purchasing app with tables for suppliers, purchase requests and request lines.
hook: Can you build a business app without writing code?
status: published
category: build
recordedWith: ObjectOS 19.0.0
voice: ai
cover: ./cover.en.jpg
channels:
  - platform: YouTube
    url: https://youtu.be/WJujUnAMpjU
    published_at: 2026-12-31
date: 2026-12-24
updated: 2027-01-01
duration: 68
video:
  url: https://media.objectos.ai/build-tables/en/cb218801e0-1080p.mp4
  width: 1920
  height: 1080
  bytes: 20127146
---

Purchasing often lives in spreadsheets: a supplier list in one, requests in another, line items in a third. In lesson 1 we move them into one system, as three tables that know about each other.

## What you will see

- Create a package, and the app that comes with it
- Build three tables: Supplier, Purchase request and Request line
- Add fields of the right type: text, currency, date, picklist and rating
- Connect the tables with a lookup field

## Transcript

Can you build a business app without writing code? In this lesson, we start from nothing and build a purchasing app.

First, create a package and call it Purchasing. The app comes with it.

Table one: suppliers. Add a city and a rating.

Table two: purchase requests. The amount is a currency field. The status is a picklist with three options. Draft. In approval. Approved.

Now add a lookup field that points to suppliers. From here on, you pick a supplier from the list.

Table three: request lines. What to buy, and how many, under each request.

Open the app, and enter the first request. Three tables, and the groundwork is done.

Next lesson: more ways to look at this data.

ObjectOS. You set the rules. The system follows them.
