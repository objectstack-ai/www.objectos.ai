// One change, two names: the audit entry (the green hero tile) starts with the
// person it was made for and the agent that made it, then holds old and new value.
export const topic = 'governance';
export const aria = 'A person and an AI agent stand linked above one green audit entry that names them both and holds the old and new value.';

export default ({ C, person, agent, box, line, ring, arrow, tile, fill, dot }) => {
  const W = C.white;
  return [
    person(330, 162, { s: 0.92, withFace: true }),
    agent(870, 166, { s: 0.92, withFace: true }),
    // the agent acts for the person
    arrow('M780 216C700 180 500 180 424 216'),
    tile(190, 364, 800, 186, {
      color: C.green, tint: C.greenTint, deg: -2,
      inner: [
        // the two names on the entry
        ring(268, 428, 19, W, 9), line('M234 494a34 29 0 0 1 68 0', W, 9),
        box(362, 406, 52, 42, W, 14, { w: 9 }), line('M354 494a34 25 0 0 1 68 0', W, 9), 
        // old value, then new value
        box(500, 414, 150, 88, W, 26), line('M546 458H604', W, 14),
        line('M686 458H738M720 438L740 458L720 478', W, 9),
        fill(776, 414, 160, 88, W, 26), line('M820 458H892', C.green, 14),
      ],
    }),
  ];
};
