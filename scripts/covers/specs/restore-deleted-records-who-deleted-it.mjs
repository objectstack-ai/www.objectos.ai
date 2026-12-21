// A deleted record goes to the recycle bin (the green hero tile) with the
// records that belong to it, and the person who holds the grant brings the
// whole set back along the lower arrow.
export const topic = 'governance';
export const aria = 'A record and its two linked records go into a green recycle bin and come back to a person.';

export default ({ C, person, box, line, arrow, tile, DASHED }) => {
  const W = C.white;
  const row = (y, w) => [box(700, y, 60, 60, W, 16, { w: 9 }), line(`M796 ${y + 30}H${796 + w}`, W, 14)];
  return [
    // where the record and its two linked records stood
    box(176, 118, 190, 116, C.ink, 30, { extra: DASHED }),
    // deleted: into the bin
    arrow('M404 176H590'),
    // the recycle bin: one entry, three records
    tile(630, 128, 370, 390, {
      color: C.green, tint: C.greenTint, deg: 2,
      inner: [row(184, 150), row(293, 110), row(402, 130)],
    }),
    // restored: back out, to the person who may
    arrow('M590 440H420'),
    person(280, 372, { s: 1.05, withFace: true }),
  ];
};
