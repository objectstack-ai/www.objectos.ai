// One definition (the indigo hero tile) hands each agent its own context:
// a long sheet for one, a short sheet for the other.
export const topic = 'ai-agents';
export const aria = 'One blue definition hands a long sheet of context to one AI agent and a short sheet to another.';

export default ({ C, tile, line, box, arrow, agent }) => {
  const W = C.white;
  return [
    tile(180, 170, 340, 330, { deg: -2, inner: line('M238 248H462M238 308H414M238 368H462M238 428H376', W, 18) }),
    arrow('M572 272C608 272 614 236 648 236'),
    arrow('M572 430C608 430 614 480 648 480'),
    box(680, 116, 164, 240, C.ink, 36), line('M718 172H806M718 215H806M718 258H806M718 301H768', C.ink, 12),
    box(680, 418, 164, 124, C.ink, 36), line('M718 464H806M718 500H768', C.ink, 12),
    agent(964, 166, { s: 0.8, withFace: true }),
    agent(964, 410, { s: 0.8, withFace: true }),
  ];
};
