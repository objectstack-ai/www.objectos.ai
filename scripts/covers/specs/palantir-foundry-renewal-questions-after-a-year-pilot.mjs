// The walk-away test: inside the platform box, the data store and the
// analysis bars stay; the definition (the indigo hero tile) leaves with you.
export const aria = 'A data store and analysis bars stay inside a platform outline while a blue definition tile leaves it along a curved arrow.';

export default ({ C, box, cylinder, bars, arrow, tile, line }) => [
  box(160, 130, 460, 420, C.ink, 44),
  cylinder(300, 218, 170, 150, { bands: 1 }),
  bars('M444 470V404M504 470V340M564 470V376'),
  arrow('M652 410C652 340 670 300 700 288'),
  tile(724, 160, 300, 330, { deg: 3, inner: line('M774 240H974M774 320H974M774 400H930', C.white, 18) }),
];
