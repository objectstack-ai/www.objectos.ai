import type { APIRoute, GetStaticPaths, ImageMetadata } from 'astro';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { LOCALES } from '../../lib/i18n';
import { THUMBNAIL_WIDTH, filmsIn } from '../../lib/videos';

// `/video-thumbnails/<film>.<locale>.jpg`: a film's cover at an address that
// stays when the cover is redrawn. Under /_astro/ the address follows the bytes,
// so a new cover turned the old address into a 404, and Google, which fetches a
// thumbnail days after it reads the page, reported "thumbnail could not be
// retrieved" and left the film out of video search.
export const getStaticPaths: GetStaticPaths = async () => {
  const covers = new Map<string, { film: string; locale: string; cover: ImageMetadata }>();
  for (const locale of LOCALES) {
    for (const { slug, cover, coverLocale } of await filmsIn(locale)) {
      covers.set(`${slug}.${coverLocale}`, { film: slug, locale: coverLocale, cover });
    }
  }
  return [...covers.values()].map(({ film, locale, cover }) => ({ params: { film, locale }, props: { cover } }));
};

export const GET: APIRoute<{ cover: ImageMetadata }> = async ({ props }) => {
  // Astro puts the source file's path on every imported image but leaves it out of the type.
  const { fsPath } = props.cover as ImageMetadata & { fsPath: string };
  const jpeg = await sharp(await readFile(fsPath))
    .resize({ width: THUMBNAIL_WIDTH })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
};
