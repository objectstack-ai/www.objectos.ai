# 视频

每支片子一个文件夹，每种语言一个文件，和博客的写法一样。成片在 Cloudflare R2（`media.objectos.ai`），这里放清单、文案和封面。

```text
content/videos/
  <片子>/
    index.zh-Hans.md       中文：片名、简介、状态，正文是这支片子在官网上的页面
    index.md               英文，写法相同
    screen.zh-Hans.webp    封面右侧的产品画面，截一小块，看得清一件事
    cover.zh-Hans.jpg      封面，由脚本画出，不要手改
    captions.ja.vtt        可选，字幕，每种语言一份
    notes.zh-Hans.md       只在仓库里用：分镜、备注、视频号等平台的文案
content/courses/
  <课程>/index.zh-Hans.md  课程：章节，以及每章有哪几支片子
content/topics/
  <专题>/index.zh-Hans.md  专题：围绕一件事挑几支片子，按 `films` 的顺序排
```

## 地址

| 页面 | 地址 |
| --- | --- |
| 视频总览 | `/zh-Hans/videos/` |
| 一个分类 | `/zh-Hans/videos/topics/build/` |
| 一支片子 | `/zh-Hans/videos/discount-approval/` |
| 一个专题 | `/zh-Hans/videos/series/sales/` |
| 一门课程 | `/zh-Hans/courses/build-first-app/` |
| 成片文件 | `media.objectos.ai/<片子>/<语言>/<版本>-1080p.mp4` |

片子和文件的地址里都没有分类，所以以后换分类、进课程，链接都不会断。文件夹名就是网址，发布以后不要改。

分类写在 `category`，名字、颜色和说明在 `src/lib/video-categories.ts`：

| 代号 | 名字 | 放什么 |
| --- | --- | --- |
| `overview` | 认识 ObjectOS | 一两分钟讲清楚是什么 |
| `business` | 业务场景 | 每支讲一件业务里的事 |
| `ai` | AI | 问数据，让 AI 按权限干活 |
| `build` | 后台开发 | 建表、流程、权限、接口 |
| `enterprise` | 企业部署 | 自己的服务器、模型和审计 |
| `stories` | 业务故事 | 一笔生意从头到尾 |

## 专题

想把几支短片放在一起发，就做一个专题，不剪合集。一支片子可以进好几个专题。没上线的片子不会显示，专题里至少有一支上线后，专题页才出现，所以可以先把后面的片子写进 `films`。

## 语言

页面先用自己的语言，没有就用英文，并标明「英语配音」。中文和英文都没有的片子，不出现在其他语言的页面上。

- 只录中文和英文两版。
- 其他语言写一个 `index.<语言>.md`，只翻译片名、简介和正文，不写 `video`，页面就放英文片，再配上 `captions.<语言>.vtt`。
- 繁体由简体自动转换，不建文件。

## 正文

正文在播放器下面，写一段介绍和「你会看到」。旁白放在最后一节，标题用「文字稿」，英文用「Transcript」：它留在仓库里做字幕和翻译的底稿，网页不显示。

## 状态

| `status` | 官网 |
| --- | --- |
| `draft` | 不显示 |
| `published` | 从 `date` 当天（北京时间早上 8 点）起可以上线，日期还没到就是定时发布，由官网每天的自动构建带上线 |
| `archived` | 不再显示 |

每种语言各记各的状态。课程也有状态，至少一节上线后才显示，没上线的课标「即将上线」。

一支片子都没上线时没有视频页，导航里的「视频」指向 YouTube 频道。

本仓库是公开的：草稿和定时发布的片子，在 GitHub 上看得到文案，也看得到已上传成片的地址。

## 封面

封面是写好的一句话加一块产品画面，底色跟着分类走。那句话写在 `hook`，用片子开头的那个问题，最多四行。放好 `screen.<语言>.webp`，再运行：

```bash
pnpm videos cover discount-approval zh-Hans
```

产品画面从录屏时的原始截图上按原尺寸截，至少 930×920；再小就要放大，封面会发虚，脚本会拒绝。

封面用在视频列表、播放器和分享卡片，发到各平台也用这一张。改了 `hook` 或分类，要重画一次。

搜索引擎和分享卡片用的缩略图在 `/video-thumbnails/<片子>.<语言>.jpg`，构建时从封面生成。重画封面不改这个地址，Google 隔几天再来取图也取得到。

## 修改日期

`date` 是首次上线那天，以后不改。已上线的片子换了成片或封面，`cover`、`upload` 和 `release` 会把 `updated` 写成当天；手工改了片名、简介或正文，自己写上。它是站点地图里的 `lastmod`，搜索引擎靠它知道这一页要重新抓取。

## 发布一支片子

先上传，发地址给负责人看，确认后再发布：

```bash
pnpm videos upload discount-approval zh-Hans /path/to/film.mp4
pnpm videos release discount-approval zh-Hans
```

官网放 1080p，不放 4K 原片：原片留在素材库（不公开的 R2 桶 `objectos-video-library`），先用 `objectstack-ai/objectstack` 仓库的命令转出一份，再把这一份交给 `upload`：

```bash
node docs/screenshots/product-demo/web-copy.mjs /path/to/film-4k.mp4 /path/to/film.mp4
```

`upload` 不再压缩，收到 4K 文件会拒绝。它把文件传到 R2，核对线上文件的大小，填好时长和地址，状态不变。它打印的地址点开就能播。`release` 把状态改成发布，日期是当天。两步的改动都提成 PR。

- 还没发布的内容都在预览站 `https://preview.blog-objectos-ai.pages.dev/zh-Hans/videos/`：main 加上所有打开的 PR，草稿和没到日期的也显示。PR 有更新就自动重建（`.github/workflows/preview.yml`）。
- 发布前填好 `recordedWith`（录制时的产品和版本），并画好封面。
- 要定时上线，给 `release` 加 `--date 2027-01-05`；`--dry-run` 只看结果，不上传。
- 上传需要环境变量 `R2_ACCOUNT_ID`、`R2_BUCKET`、`R2_ACCESS_KEY_ID`、`R2_SECRET_ACCESS_KEY`，它们不进仓库。

`pnpm videos list` 列出全部片子和当前状态。

- 发到视频号、YouTube 等平台后，把地址记进 `channels`，写法和博客相同。
- 有 AI 配音的片子（`voice: ai`），发布时要勾选平台的 AI 内容声明。
- 下架只是让官网不再显示。要让旧地址也打不开，还要在 Cloudflare 删掉文件并清除缓存。
