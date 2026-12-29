// The cover of a film: its hook (the question the film opens with) in the
// language of the page, beside a piece of the product, on the colour of its
// category. The list, the player, the share image and the video platforms all
// show this one picture.
//
// A blog cover carries no words (docs/cover-style.md). A film's does: on a
// platform it stands alone, among other people's films, with no heading.
//
//   ┌───────────────────────────────┐ 1920x1080
//   │  Category                     │
//   │  The hook,       ┌────────────┤
//   │  up to four      │  a piece   │ the picture runs off the right and the
//   │  lines           │  of the    │ bottom edge
//   │                  │  product   │
//   │  ■ ObjectOS      │            │
//   └──────────────────┴────────────┘

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { prepareOgFonts, titleFont, uncoveredText } from './og-fonts.mjs';
import { titleUnits } from './og-composite.mjs';

export const COVER = { width: 1920, height: 1080 };
const LEFT = 112;
// The list pages put a play button at the centre, so the lines end before it.
const HOOK = { width: 700, top: 250, sizes: [108, 100, 92, 84, 76, 68], maxLines: 4, leading: 1.22 };
const PICTURE = { left: 980, top: 150, radius: 28, border: 10 };

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * @param {object} film
 * @param {string} film.hook
 * @param {string} film.label The category's name in this language.
 * @param {string} film.color The category's colour, dark enough for white text.
 * @param {string} film.locale
 * @param {string} film.picture The piece of the product, about as wide as high.
 * @param {string} film.out
 * @param {string} film.scratch An empty directory for the decoded fonts.
 */
export async function drawFilmCover({ hook, label, color, locale, picture, out, scratch, root = process.cwd() }) {
  const { conf, faces } = await prepareOgFonts(scratch);
  const missing = uncoveredText(hook + label, faces);
  if (missing.length) throw new Error(`film cover: no bundled font draws ${JSON.stringify(missing)}`);
  // fontconfig reads this once, when sharp first draws text.
  process.env.FONTCONFIG_FILE = conf;
  const { default: sharp } = await import('sharp');

  const text = async (value, size, { width, opacity = 1, leading = HOOK.leading } = {}) => {
    const markup =
      `<span foreground="#ffffff" alpha="${Math.round(opacity * 100)}%" ` +
      `line_height="${Math.round(size * leading * 1024)}">${escape(value)}</span>`;
    return sharp({ text: { text: markup, font: titleFont(locale, size), dpi: 72, wrap: 'word-char', rgba: true, width } })
      .png()
      .toBuffer({ resolveWithObject: true });
  };

  const whole = titleUnits(hook, locale).join('');
  let title;
  // Chinese breaks between any two characters, so a question in two halves gets one line for each where they fit.
  const halves = locale.startsWith('zh') ? whole.split(/(?<=[，。？！])(?=.)/u) : [];
  if (halves.length === 2) {
    for (const size of HOOK.sizes) {
      const widths = await Promise.all(halves.map(async (half) => (await text(half, size)).info.width));
      if (Math.max(...widths) > HOOK.width) continue;
      title = await text(halves.join('\n'), size);
      break;
    }
  }
  for (const size of title ? [] : HOOK.sizes) {
    const drawn = await text(whole, size, { width: HOOK.width });
    // A closing mark never stands on a line of its own: the next size down takes it back.
    if (/\p{P}$/u.test(whole)) {
      const bare = await text(whole.slice(0, -1), size, { width: HOOK.width });
      if (drawn.info.height - bare.info.height > size / 2) continue;
    }
    if (drawn.info.height <= size * HOOK.leading * HOOK.maxLines && drawn.info.width <= HOOK.width) {
      title = drawn;
      break;
    }
  }
  if (!title) throw new Error(`film cover: "${hook}" does not fit ${HOOK.maxLines} lines; shorten it`);

  const width = COVER.width - PICTURE.left;
  const height = COVER.height - PICTURE.top;
  const { radius, border } = PICTURE;
  const screen = await sharp(picture).metadata();
  if (screen.width < width - border || screen.height < height - border) {
    throw new Error(`film cover: ${picture} is ${screen.width}x${screen.height}; cut at least ${width - border}x${height - border} from the original screenshot, a smaller piece is stretched and blurs`);
  }
  // Only the top left corner is on the canvas; the others are cut by its edges.
  const corner = (r) => Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width + r}" height="${height + r}" rx="${r}" fill="#fff"/></svg>`);
  const shot = await sharp(picture)
    .resize(width - border, height - border, { fit: 'cover', position: 'left top' })
    .extend({ top: border, left: border, background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .ensureAlpha()
    .png()
    .toBuffer();
  const inner = Buffer.from(
    `<svg width="${width}" height="${height}"><rect x="${border}" y="${border}" width="${width + radius}" height="${height + radius}" rx="${radius - border / 2}" fill="#fff"/></svg>`
  );
  const card = await sharp(await sharp(corner(radius)).ensureAlpha(0.28).composite([{ input: corner(radius), blend: 'dest-in' }]).png().toBuffer())
    .composite([{ input: await sharp(shot).composite([{ input: inner, blend: 'dest-in' }]).png().toBuffer() }])
    .png()
    .toBuffer();

  const mark = await sharp(readFileSync(path.join(root, 'public', 'logo.svg')), { density: 300 }).resize(56, 56).png().toBuffer();
  const name = await text('ObjectOS', 40);
  const category = await text(label, 38, { opacity: 0.78 });

  return sharp({ create: { ...COVER, channels: 3, background: color } })
    .composite([
      { input: card, left: PICTURE.left, top: PICTURE.top },
      { input: category.data, left: LEFT, top: 150 },
      { input: title.data, left: LEFT, top: HOOK.top },
      { input: mark, left: LEFT, top: COVER.height - 56 - 100 },
      { input: name.data, left: LEFT + 56 + 20, top: COVER.height - 100 - 28 - Math.round(name.info.height / 2) + 3 },
    ])
    // Every size on the site is cut from this file, so it keeps full colour detail:
    // halved, as JPEG does by default, coloured words on the screen blur.
    .jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true })
    .toFile(out);
}
