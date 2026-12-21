// Four rows head for a total. The green tile is the written definition: the
// rows that count pass through it, the crossed-off one is stopped. Two bars
// come out, one per currency.
export const aria = 'Four record rows head for a green tile of rules; three pass on to a result and one is stopped.';

export default ({ C, box, line, arrow, tile, stopBar, bars, DASHED }) => {
  const W = C.white;
  const rule = (y) => [line(`M524 ${y}l14 14 26 -28`, W, 11), line(`M600 ${y}H734`, W, 11)];
  const row = (y) => [box(150, y, 206, 82, C.ink, 26), line(`M188 ${y + 41}h52M276 ${y + 41}h42`)];
  return [
    row(112), row(232), row(352),
    box(150, 472, 206, 82, C.grey, 26, { extra: DASHED }),
    arrow('M378 153H440'), arrow('M378 273H440'), arrow('M378 393H440'),
    line('M378 513H414', C.red), stopBar(432, 513),
    tile(476, 148, 316, 350, { color: C.green, tint: C.greenTint, deg: -2, inner: [240, 323, 406].flatMap(rule) }),
    arrow('M836 323H872'),
    box(904, 214, 146, 218, C.ink, 34),
    bars('M954 386V262M1000 386V312', C.ink, 28),
  ];
};
