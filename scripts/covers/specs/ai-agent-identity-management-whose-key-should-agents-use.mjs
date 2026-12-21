// An AI agent gets an identity badge of its own (the green hero tile): its own
// face and its own key. A named person answers for it, and with that badge it
// reaches one set of records.
export const topic = 'governance';
export const aria = 'A person answers for a green identity badge that carries an AI agent and its own key; the badge opens a set of records.';

export default ({ C, person, agent, box, line, arrow, tile, ring }) => {
  const W = C.white;
  return [
    // the named owner
    person(244, 230, { s: 1.05, withFace: true }),
    line('M344 338H400'),
    // the agent's own badge
    tile(440, 112, 330, 440, {
      color: C.green, tint: C.greenTint, deg: -2,
      inner: [
        line('M578 148H632', W, 12),
        agent(605, 262, { color: W, s: 0.95, withFace: true }),
        // its own key
        ring(530, 486, 28, W, 12),
        line('M558 486H690M690 486V514M652 486V508', W, 12),
      ],
    }),
    arrow('M816 338H862'),
    // the records it may reach
    box(890, 210, 160, 256, C.ink, 32),
    line('M930 278H1010'), line('M930 338H1010'), line('M930 398H984'),
  ];
};
