# marketing

## Content publishing

A post goes live on its `date`, not when it is merged. `status` says whether it
may:

- `published` (the default): live from 00:00 UTC (08:00 Beijing) on its `date`.
  Merged earlier, it waits: no page, no listing, no feed or sitemap entry. The
  deploy workflow rebuilds the site every day at 02:07 UTC to publish what is due.
- `draft`: never on the site. `pnpm dev` shows drafts and waiting posts with a pill;
  a build with `SHOW_DRAFTS=1` includes drafts, for previews.
- `archived`: was live; kept in the repository, off the site.

`pnpm content:lint` lists every post that is not live yet, with its day. To see
the site as it will be on a given day: `RELEASE_AS_OF=2027-01-18 pnpm build`.
This repository is public, so a merged post can be read on GitHub before its day.

Useful commands:

```sh
pnpm content:lint
pnpm content:lint --published
```

`content:lint` is deterministic and runs during `pnpm build` for published
content.

Feeds are generated at `/rss.xml` for English and `/<locale>/rss.xml` for each
localized blog.
