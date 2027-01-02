---
title: 用 Claude Code 搭一个小应用
description: 说清需求，Claude Code 写出定义，过了校验就能在浏览器里打开。例子是一个设备借用登记。
hook: 说几句话，能搭出一个能用的应用吗？
status: published
category: build
voice: ai
recordedWith: ObjectStack 19.0.0，Claude Code 2.1.358
cover: ./cover.zh-Hans.jpg
channels: []
duration: 126
video:
  url: https://media.objectos.ai/claude-code-tutorial/zh-Hans/454c8a95d8-1080p.mp4
  width: 1920
  height: 1080
  bytes: 37872585
date: 2026-12-24
updated: 2027-01-01
---

办公室的投影仪借出去了，在谁手里？这支教程用 Claude Code 搭一个设备借用登记，从建项目到在浏览器里打开，中间还改了一次需求。片子不长，照着下面的步骤可以自己做一遍。

## 照着做

先建项目。需要 Node.js 22 或更高版本和 pnpm，还要装好 Claude Code。

```bash
npm create objectstack@latest device-loans -- --template blank --locale zh-Hans,en
cd device-loans
claude
```

建项目时会给 Claude Code 装上一套 ObjectStack 技能，写在 `.claude/skills/`。然后把需求告诉它，片中用的是这一段：

> 帮我做一个设备借用登记，界面用中文。设备：名称、编号、类别（笔记本、投影仪、相机、其他）、状态（可借、已借出、维修中）。借用记录：关联一台设备，记下借用人、借出日期、应还日期、归还日期。借用记录上加一个「归还」按钮，只在还没归还时出现，点了就填上今天的归还日期。设备要有列表，也要有按状态分列的看板。菜单放在最前面，带几条中文示例数据。做完运行 pnpm run validate。

写完以后启动，在浏览器里打开终端里显示的地址：

```bash
pnpm run dev
```

用了一下，发现借出去的设备还写着「可借」，就回去补一句：

> 借出去以后，设备还写着「可借」。改成自动的：新建借用记录时，设备变成「已借出」；点了归还，设备变回「可借」。做完再跑一遍校验。

## 要知道的几件事

- 画面是真实录制的。Claude Code 写第一版用了 1 分 46 秒，改状态用了 52 秒，片中这两段是快进。用的模型是 Claude Sonnet 5.6。
- 每次写出来的代码不会完全一样。校验没过时，它会照着提示改，改好再跑一遍。
- 这时只有管理员能用。要给同事用，还要让它加一个权限集，再分配给他们。Claude Code 在片中也提醒了这一点。

## 文字稿

说几句话，能搭出一个能用的应用吗？今天用 Claude Code 试一次，管一管借出去的投影仪。

先建项目，一条命令。它装好依赖，还给 Claude Code 装上一套技能，里面写着 ObjectStack 的规矩。

打开 Claude Code，把需求说清楚。两张表，一个归还按钮，一个看板，再要几条示例数据。

它先读技能，再动手写。这一段是快进，实际用了不到两分钟。

写出来的不是一堆页面，是定义。有哪些字段，按钮什么时候出现，几行就看完。

写完要过一道校验。哪里不对，校验会指出位置，也写明怎么改。照着改好，就通过了。

启动，在浏览器里打开。设备列表有了，看板也有了。

打开一条借用记录，点归还。日期填好了，按钮也收起来了。

可是借出去以后，设备还写着可借。回去补一句：借出时改成已借出，归还后变回可借。

它补了两条规则，写在一个新文件里。你看一眼，就知道改了什么。

再借一台试试，设备自己变成已借出。点归还，又变回可借。

ObjectStack。你说需求，AI 来写，你来把关。
