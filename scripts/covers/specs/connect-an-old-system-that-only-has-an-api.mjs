// One key, two people: the indigo door (the hero) holds the old system's one
// API key; a permitted member passes through its slot to the vendor's API, a
// member without the permission is stopped before the door.
export const topic = 'integration-data';
export const aria = 'Two people approach a blue door that holds the only key to an old system’s API; one passes through the door to the API, the other is stopped before it.';

export default ({ C, person, door, box, ring, arrow, line, stopBar }) => [
  person(238, 150, { s: 0.8, withFace: true }),
  person(238, 386, { s: 0.8, withFace: true }),
  door(432, 120, 236, 420, [218], { slotW: 150 }),
  // the one key the door holds: white detail on the hero
  ring(512, 410, 32, C.white),
  line('M544 410H612M590 410v26M612 410v18', C.white),
  // the permitted member's call reaches the door's slot
  arrow('M326 218H400'),
  // the other member's call is refused before the door
  line('M326 452H384', C.red, 7), stopBar(398, 452),
  // through the door, one call to the vendor's API
  arrow('M696 330H766'),
  box(794, 180, 226, 300, C.ink, 40),
  line('M842 262H972M842 330H972M842 398H928'),
];
