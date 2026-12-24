// The layer alternative: a platform of three stacked layers. The outer two
// stay outlines; one solid tile (the indigo hero) stands in for the middle one.
export const aria = 'A stack of three platform layers: the top and bottom are outlines, and a solid blue tile stands in for the middle one.';

export default ({ C, box, ring, line, bars, tile }) => {
  const W = C.white;
  return [
    box(200, 104, 640, 124, C.grey, 40), bars('M270 192V166M320 192V140M370 192V156', C.grey, 22), line('M450 166H740', C.grey),
    box(200, 451, 640, 124, C.grey, 40),
    ring(290, 513, 24, C.grey), line('M332 513H428', C.grey), ring(470, 513, 24, C.grey), line('M512 513H608', C.grey), ring(650, 513, 24, C.grey),
    tile(330, 262, 660, 134, { deg: -2, inner: [ring(420, 329, 28, W, 12), line('M470 329H560', W, 12), ring(610, 329, 28, W, 12), line('M700 329H890M866 305l26 24-26 24', W, 14)] }),
  ];
};
