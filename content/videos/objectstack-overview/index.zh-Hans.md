---
title: ObjectStack：一份定义，跑出整个应用
description: 对象、视图、流程、权限写成一份定义，运行时直接跑成应用。人和智能体用的是同一套规则。
hook: AI 写的企业软件，凭什么敢用？
status: published
category: build
voice: ai
recordedWith: ObjectStack 19.0.0
cover: ./cover.zh-Hans.jpg
channels: []
duration: 120
video:
  url: https://media.objectos.ai/objectstack-overview/zh-Hans/9abf1563c6-1080p.mp4
  width: 1920
  height: 1080
  bytes: 37106975
date: 2026-12-24
updated: 2027-01-01
---

让 AI 在空仓库里写企业软件，写得越快，要人审的代码越多。ObjectStack 换了一种做法：AI 写的是一份带类型的定义，运行时照着它跑。这支片子用一个示例应用走一遍，从一个只有三个字段的对象，到界面、流程、审批，再到智能体的权限。

## 你会看到

- 一个对象、三个字段，写在自己的代码仓库里
- 启动以后就有界面、REST 接口和 MCP 服务
- 同一批任务，显示成表格、看板、日历和甘特图
- 大额预算按金额走不同的审批，谁提的、谁批的都有记录
- 同一个 MCP 请求，管理员的密钥能写，只读的密钥被拒绝

片中的 MCP 请求由脚本发出，没有接大模型。返回的结果和拒绝信息，都是运行时当场给的。

## 自己试一试

```bash
npm create objectstack@latest
```

片中的示例应用在 [ObjectStack 仓库](https://github.com/objectstack-ai/objectstack)的 `examples/app-showcase` 目录。

## ObjectStack 和 ObjectOS 是什么关系

ObjectStack 是开放的协议和开源的运行时。为了运行它，ObjectStack 仓库提供 ObjectOS Community（`ghcr.io/objectstack-ai/objectstack` 镜像、`os start` 和 Console），免费，可以自己部署。ObjectOS Cloud 是托管版本，ObjectOS 企业版是自管理、需许可的版本。

## 文字稿

AI 写的企业软件，凭什么敢用？让它在空仓库里写，出来的是一堆一次性代码。不如先给它一套词汇：对象、视图、流程、权限。

这是一个团队对象。一个对象，三个字段，带类型，放在你自己的仓库里。

把运行时启动起来，它已经是一个应用，有 REST 接口，也有 MCP 服务。

同一批任务，可以是表格，看板，日历，甘特图。视图是声明出来的，不用一页一页写。

仪表盘也一样，指标和图表，直接连着实时数据。

更习惯点鼠标？Studio 里打开的，是同一份定义。

自动化是一张图。大额预算先给经理批，超过五十万，再给高管批。

申请都进审批中心，点开就能批。谁提的，谁批的，都有记录。

智能体也是用户。同样是通过 MCP 新建一条记录，运行时会记下，是谁建的。

换成只读密钥，发同样的请求，运行时直接拒绝。人有什么权限，它就有什么权限。

AI 来写，运行时来跑，智能体来操作，归你所有。这份定义，就是业务的本体。本体即软件。
