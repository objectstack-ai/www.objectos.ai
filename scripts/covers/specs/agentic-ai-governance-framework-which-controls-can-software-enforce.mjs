// The refusal test: an AI agent sends two requests to a list of controls (the
// blue hero tile). One is allowed and reaches the record; the other is
// stopped before it gets there. One control on the list has no tick.
export const topic = 'governance';
export const aria = 'An AI agent sends two requests to a blue list of controls; one reaches the record, the other is stopped.';

export default ({ C, agent, tile, line, arrow, box, stopBar, dot }) => {
  const W = C.white;
  return [
    agent(236, 226, { s: 1, withFace: true }),
    arrow('M340 262H410'),
    line('M340 414H388', C.red),
    stopBar(408, 414),
    tile(452, 134, 330, 408, {
      color: C.brand, tint: C.brandTint, deg: 2,
      inner: [
        line('M500 212l18 18 34-34', W, 12), line('M592 214H730', W, 16),
        line('M500 302l18 18 34-34', W, 12), line('M592 304H706', W, 16),
        line('M500 392l18 18 34-34', W, 12), line('M592 394H730', W, 16),
        dot(526, 474, 9, W), line('M592 474H690', W, 16),
      ],
    }),
    arrow('M822 262H872'),
    box(906, 176, 144, 196, C.ink, 30),
    line('M942 236H1014'), line('M942 284H1000'),
  ];
};
