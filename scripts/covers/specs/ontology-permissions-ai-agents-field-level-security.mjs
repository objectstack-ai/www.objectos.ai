// One record (the green hero tile and its three field bars) answers two people:
// one receives all three fields, the other two fields and a refused third
// (a thin red path ending at a stop bar), the hidden salary.
export const aria = 'A green record of three fields feeds two people; one gets all three fields, the other gets two and a refused third.';

export default ({ C, person, box, bars, arrow, line, stopBar, tile }) => {
  const W = C.white;
  return [
    tile(190, 170, 360, 320, {
      color: C.green, tint: C.greenTint, deg: -2,
      inner: bars('M262 260H478M262 330H430M262 400H458', W, 34),
    }),
    arrow('M604 262C646 262 650 208 682 208'),
    arrow('M604 404C646 404 650 454 682 454'),
    person(760, 162, { s: 0.7, withFace: true }),
    person(760, 404, { s: 0.7, withFace: true }),
    box(860, 130, 170, 150, C.ink, 32),
    bars('M900 170H990M900 205H970M900 240H982', C.ink, 22),
    box(860, 372, 170, 150, C.ink, 32),
    bars('M900 412H990M900 447H970', C.ink, 22),
    line('M900 482H950', C.red, 6),
    stopBar(968, 482),
  ];
};
