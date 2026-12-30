// Building an ontology for AI: two linked objects (customer, contract) lead
// into the invoice, the indigo hero tile with its one green action; an agent
// on the right calls into it.
export const aria = 'Two linked object outlines lead into a blue object tile with a green action; an AI agent on the right calls into it.';

export default ({ C, box, tile, fill, line, arrow, agent }) => [
  box(150, 130, 200, 150, C.ink, 40),
  line('M188 190H312M188 232H272', C.ink, 9, ' stroke-opacity=".35"'),
  box(150, 395, 200, 150, C.ink, 40),
  line('M188 455H312M188 497H272', C.ink, 9, ' stroke-opacity=".35"'),
  line('M362 205C410 205 410 270 438 270'),
  line('M362 470C410 470 410 405 438 405'),
  tile(452, 150, 300, 380, { deg: -2, inner: line('M500 236H704M500 306H664', C.white, 16) + fill(494, 400, 216, 64, C.green, 32) }),
  arrow('M872 252H804'),
  agent(950, 236, { s: 0.92, withFace: true }),
];
