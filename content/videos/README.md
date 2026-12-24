# 视频

每支片子一个文件夹，每种语言一个文件，和博客的写法一样。成片在 Cloudflare R2（`media.objectos.ai`），这里只有清单、文案和封面。

```text
content/videos/
  <片子>/
    index.md               英文版
    index.zh-Hans.md       中文版
    poster.zh-Hans.jpg     封面，上传成片时生成
    captions.zh-Hans.srt   可选，平台要单独上传字幕时放
```

文件开头的字段是片名、简介、分类和发布状态，正文放旁白和各平台的发布文案。正文不会出现在官网上。还没开始做的语言不建文件；繁体页面由简体自动转换。

## 状态

| `status` | 官网 |
| --- | --- |
| `draft` | 不显示 |
| `published` | 从 `date` 当天（北京时间）起显示，日期还没到就是定时发布，到期由官网每天 10:22 的自动构建带上线 |
| `archived` | 不再显示 |

中文和英文各记各的状态。某种语言一支都没上线时，那种语言没有视频页，导航里的「视频」指向 YouTube 频道。

本仓库是公开的：草稿和定时发布的片子，在 GitHub 上看得到文案，也看得到已上传成片的地址。

## 发布一支片子

审片通过后再上传：

```bash
pnpm videos release discount-approval zh-Hans /path/to/film.mp4 --date 2027-01-05
```

脚本把原片传到 R2，不重新压缩，核对线上文件的大小，生成封面，并填好状态、日期、时长和地址。然后把改动提成 PR。

- 不写 `--date` 就是当天上线；`--dry-run` 只看结果，不上传。
- 封面默认取第 1 秒，用 `--poster-at 12` 换一帧，或用 `--poster 图片` 指定。
- 上传需要环境变量 `R2_ACCOUNT_ID`、`R2_BUCKET`、`R2_ACCESS_KEY_ID`、`R2_SECRET_ACCESS_KEY`，它们不进仓库。

`pnpm videos list` 列出全部片子和当前状态。

- 发到视频号、YouTube 等平台后，把地址记进 `channels`，写法和博客相同。
- 有 AI 配音的片子（`voice: ai`），发布时要勾选平台的 AI 内容声明。
- 下架只是让官网不再显示。要让旧地址也打不开，还要在 Cloudflare 删掉文件并清除缓存。
