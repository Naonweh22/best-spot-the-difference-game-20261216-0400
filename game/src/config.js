// Twinlight Harbor — tuning, palettes and the difference catalogue.
// Each picture is a 640x480 logical painting; the renderer scales both
// panels to the window, so click maths never depends on screen size.
export const PANEL = { w: 640, h: 480 };
export const FIELD = { w: 1440, h: 900 };
export const LAYOUT = {
  left:  { x: 56,  y: 172, w: 640, h: 480 },
  right: { x: 744, y: 172, w: 640, h: 480 },
};

// Every difference the painter knows how to make. x/y/r are in panel
// coordinates: the click target, the marker ring and the hint pulse all
// read from here, so what you see is exactly what you can click.
export const DIFFS = {
  sunRays:    { x: 96,  y: 84,  r: 52, label: 'the sun lost its rays' },
  cloud:      { x: 470, y: 70,  r: 46, label: 'a small cloud drifted away' },
  birds:      { x: 330, y: 96,  r: 44, label: 'one gull flew off' },
  kite:       { x: 552, y: 128, r: 40, label: 'the kite changed colour' },
  snowcap:    { x: 300, y: 210, r: 42, label: 'the snowcap melted' },
  lampStripe: { x: 86,  y: 268, r: 40, label: 'the lighthouse stripe changed' },
  lampWindow: { x: 86,  y: 214, r: 34, label: 'the lamp-room window went dark' },
  flag:       { x: 118, y: 150, r: 36, label: 'the harbour flag changed colour' },
  smoke:      { x: 228, y: 222, r: 42, label: 'the chimney smoke vanished' },
  roof:       { x: 392, y: 282, r: 46, label: 'a roof was repainted' },
  roundWin:   { x: 252, y: 318, r: 36, label: 'the round window went dark' },
  awning:     { x: 478, y: 322, r: 44, label: 'the market awning changed stripes' },
  apples:     { x: 566, y: 286, r: 44, label: 'the apples left the tree' },
  sail:       { x: 208, y: 388, r: 48, label: 'the sail stripe changed' },
  hull:       { x: 330, y: 430, r: 46, label: 'the little boat was repainted' },
  lantern:    { x: 516, y: 404, r: 38, label: 'a pier lantern went out' },
  cat:        { x: 452, y: 448, r: 38, label: 'the harbour cat wandered off' },
  fish:       { x: 120, y: 438, r: 40, label: 'the jumping fish stayed down' },
  buoy:       { x: 592, y: 438, r: 38, label: 'the buoy changed colour' },
  crates:     { x: 155, y: 322, r: 40, label: 'a crate went missing' },
};

export const LEVELS = [
  {
    name: 'Dawn Harbor', sub: 'First light over the water',
    time: 150, hints: 3,
    diffs: ['sunRays','cloud','birds','lampStripe','flag','smoke','roof','sail','lantern','cat'],
    sky: ['#2e4a7a','#7fb2d9','#f6c98b'], sea: ['#2f6f8f','#174a63'],
    hill: '#3d6b5e', hill2: '#2c5249', sun: '#ffd97a', cloud: '#fdf3e3',
    roofA: '#c75b39', roofB: '#8a4a6b', wall: '#f3e2c2', wall2: '#e8cfa8',
  },
  {
    name: 'Noon Market', sub: 'The quay is busy and bright',
    time: 135, hints: 3,
    diffs: ['kite','snowcap','lampWindow','roundWin','awning','apples','hull','fish','buoy','crates'],
    sky: ['#3a7bd5','#8ec9ee','#dff3fb'], sea: ['#2e8fa3','#17617a'],
    hill: '#4a8a5f', hill2: '#356b47', sun: '#fff3a6', cloud: '#ffffff',
    roofA: '#b84a32', roofB: '#3f6d8e', wall: '#fdf0d5', wall2: '#f2ddba',
  },
  {
    name: 'Lantern Dusk', sub: 'Last light, lamps coming on',
    time: 120, hints: 2,
    diffs: ['birds','kite','lampStripe','lampWindow','smoke','awning','apples','sail','lantern','buoy'],
    sky: ['#241f4e','#6b4a8a','#e88a5a'], sea: ['#274b73','#12283f'],
    hill: '#2e4a52', hill2: '#1f363d', sun: '#ffb37a', cloud: '#e8c9d8',
    roofA: '#8a3b2e', roofB: '#5a3a6b', wall: '#e8d3ae', wall2: '#d9bd8f',
  },
];

export const SCORE = { find: 100, streakBonus: 25, wrong: -40, hint: -60, secondLeft: 5 };
