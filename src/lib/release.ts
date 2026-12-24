/**
 * The moment the site is built for: now, or RELEASE_AS_OF (an ISO date) when
 * set, which CI uses to build the site as it will be once everything is out.
 */
export function releaseNow(): Date {
  const asOf = process.env.RELEASE_AS_OF;
  if (!asOf) return new Date();
  const date = new Date(asOf);
  if (Number.isNaN(date.getTime())) throw new Error(`RELEASE_AS_OF is not a date: ${asOf}`);
  return date;
}

/**
 * Is a blog post or a film live? A draft never is; a published one is from its
 * `date` on, so a batch can be merged ahead and each goes live on its day.
 */
export const isLive = (data: { status: string; date?: Date }, now: Date = releaseNow()): boolean =>
  data.status !== 'draft' && data.date !== undefined && data.date.getTime() <= now.getTime();
