// One question, counted by the system (the green hero tile and its bars), comes
// back to two people as two different charts: each person sees the totals of
// the deals they may see.
export const aria = 'A green tile of bars feeds two people, each holding a different small bar chart.';

export default ({ C, person, box, bars, arrow, tile }) => {
  const W = C.white;
  return [
    tile(190, 170, 360, 320, {
      color: C.green, tint: C.greenTint, deg: -2,
      inner: bars('M262 430V330M330 430V270M398 430V360M466 430V230', W, 34),
    }),
    arrow('M604 262C646 262 650 208 682 208'),
    arrow('M604 404C646 404 650 454 682 454'),
    person(760, 162, { s: 0.7, withFace: true }),
    person(760, 404, { s: 0.7, withFace: true }),
    box(860, 130, 170, 150, C.ink, 32),
    bars('M904 246V206M948 246V168M992 246V226', C.ink, 22),
    box(860, 372, 170, 150, C.ink, 32),
    bars('M920 488V426M976 488V418', C.ink, 22),
  ];
};
