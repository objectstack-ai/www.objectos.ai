// One agent, one database, two ways in: the dashed grey route goes straight to
// the tables; the other passes through the ontology (the indigo hero tile of
// named objects, actions and permissions) before it reaches the same data.
export const topic = 'ai-agents';
export const aria = 'An AI agent reaches a database two ways: a dashed grey line straight to the tables, and a path through a blue layer of named business objects.';

export default ({ C, agent, line, arrow, tile, cylinder, DASHED }) => {
  const W = C.white;
  return [
    agent(250, 300, { s: 0.85, withFace: true }),
    // the plain route: straight to the tables, over the top
    arrow('M330 230C410 120 770 120 872 236', C.grey, 9, DASHED),
    // the ontology route
    arrow('M352 410H428'),
    tile(452, 262, 316, 290, { deg: 2, inner: line('M510 332H712M510 407H672M510 482H692', W, 18) }),
    arrow('M814 410H876', C.green),
    cylinder(970, 240, 150, 240, { bands: 1 }),
  ];
};
