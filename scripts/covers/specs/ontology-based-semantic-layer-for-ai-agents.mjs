// One metric definition (the indigo hero tile) feeds two readers: a dashboard
// on the left and an AI agent on the right show the same green number bar.
export const topic = 'ai-agents';
export const aria = 'One blue metric definition in the middle feeds a dashboard on the left and an AI agent on the right; both show the same green figure.';

export default ({ C, tile, line, fill, box, bars, arrow, agent }) => [
  tile(465, 116, 270, 420, { deg: 2, inner: line('M515 212H635M515 286H680', C.white, 16) + fill(515, 380, 170, 72, C.green, 36) }),
  arrow('M448 417H386'), arrow('M774 443H820'),
  // dashboard: a small chart and the figure
  box(150, 150, 210, 350), bars('M200 300V250M255 300V210M310 300V270', C.ink, 24), fill(190, 390, 130, 54, C.green, 27),
  // agent: a speech card carrying the same figure
  agent(950, 215, { s: 0.92, withFace: true }), box(850, 386, 200, 114, C.ink, 36), fill(885, 416, 130, 54, C.green, 27),
];
