// The exit: the definition (the indigo hero tile) leaves the hosted platform
// on the left and runs in an open runtime on the right; the records (the grey
// cylinder) stay where they were.
export const aria = 'A blue definition tile leaves a hosted platform, whose grey records stay behind, and runs in an open runtime on the right.';

export default ({ C, box, cylinder, tile, line, arrow }) => [
  box(150, 150, 250, 380, C.ink, 44),
  cylinder(275, 272, 130, 150, { color: C.grey, bands: 1 }),
  tile(452, 172, 280, 330, { deg: -3, inner: line('M500 256H684M500 328H650M500 400H672', C.white, 16) }),
  arrow('M782 340H826'),
  box(858, 150, 192, 380, C.ink, 44),
  line('M906 340l34 34 64 -68', C.green, 14),
];
