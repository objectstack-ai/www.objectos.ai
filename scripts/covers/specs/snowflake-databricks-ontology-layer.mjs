// The ask-act-ask loop: a warehouse feeds the operational record (the indigo
// hero tile) one way; a person asks it (top) and acts on it (green, bottom).
export const topic = 'integration-data';
export const aria = 'A database feeds a blue record tile one way; a person reads an answer from the tile and sends a green action back into it.';

export default ({ C, cylinder, arrow, tile, line, person }) => [
  cylinder(254, 232, 200, 214, { bands: 2 }),
  arrow('M378 340H438'),
  tile(480, 180, 330, 310, { deg: 2, inner: [line('M532 256H758M532 330H700', C.white, 18), line('M532 420l30 30 58 -62', C.white, 18)] }),
  person(966, 292, { s: 0.92, withFace: true }),
  arrow('M842 206C880 158 926 168 948 220'),
  arrow('M960 466C940 540 880 556 834 512', C.green),
];
