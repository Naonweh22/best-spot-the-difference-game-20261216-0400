// The harbour painting. drawScene paints one panel; `altered` is the set of
// difference ids active in this level, and only the right-hand panel passes
// it — every other brushstroke is identical, which is the whole game.
import { PANEL } from './config.js';

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r); c.closePath();
}
function circ(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function poly(c, pts, fill) {
  c.fillStyle = fill; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}
function cloud(c, x, y, s, fill) {
  c.fillStyle = fill;
  for (const [dx, dy, r] of [[0,0,26],[30,4,20],[-30,6,18],[8,-12,20]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill();
  }
  rr(c, x - 48 * s, y, 96 * s, 18 * s, 9 * s); c.fill();
}
function bird(c, x, y, s, col) {
  c.strokeStyle = col; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
  c.beginPath(); c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
}
function windowRect(c, x, y, w, h, lit) {
  c.fillStyle = '#5a4232'; rr(c, x - 2, y - 2, w + 4, h + 4, 3); c.fill();
  c.fillStyle = lit ? '#ffd97a' : '#33455e'; rr(c, x, y, w, h, 2); c.fill();
  c.strokeStyle = 'rgba(90,66,50,.8)'; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h);
  c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke();
}

export function drawScene(c, ox, oy, level, altered, t) {
  const has = (id) => altered.has(id);
  c.save(); c.translate(ox, oy);
  c.beginPath(); c.rect(0, 0, PANEL.w, PANEL.h); c.clip();

  // Sky and sun.
  const sky = c.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, level.sky[0]); sky.addColorStop(.62, level.sky[1]); sky.addColorStop(1, level.sky[2]);
  c.fillStyle = sky; c.fillRect(0, 0, PANEL.w, 348);
  if (!has('sunRays')) {
    c.strokeStyle = 'rgba(255,217,122,.85)'; c.lineWidth = 5; c.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6 + .2;
      c.beginPath();
      c.moveTo(96 + Math.cos(a) * 44, 84 + Math.sin(a) * 44);
      c.lineTo(96 + Math.cos(a) * 60, 84 + Math.sin(a) * 60); c.stroke();
    }
  }
  circ(c, 96, 84, 36, level.sun); circ(c, 96, 84, 30, '#ffe9a8');

  cloud(c, 250, 64, .8, level.cloud);
  if (!has('cloud')) cloud(c, 470, 70, .72, level.cloud);
  cloud(c, 560, 44, .55, level.cloud);

  // Gulls (one leaves in the altered panel) and a kite.
  bird(c, 300, 104, 1, '#2c3e50'); bird(c, 336, 88, .85, '#2c3e50');
  if (!has('birds')) bird(c, 366, 112, .7, '#2c3e50');
  bird(c, 180, 130, .65, '#2c3e50');
  c.strokeStyle = 'rgba(44,62,80,.55)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(552, 128); c.quadraticCurveTo(520, 190, 492, 250); c.stroke();
  poly(c, [[552,102],[574,128],[552,156],[530,128]], has('kite') ? '#3f8e6d' : '#e4572e');
  poly(c, [[552,102],[574,128],[552,128]], has('kite') ? '#57b58a' : '#f2845c');
  for (let i = 0; i < 4; i++) circ(c, 544 - i * 9, 168 + i * 20, 4, i % 2 ? '#f2c14e' : '#e4572e');

  // Hills, one with a snowcap that can melt.
  poly(c, [[0,348],[120,214],[250,348]], level.hill2);
  poly(c, [[120,348],[300,196],[470,348]], level.hill);
  poly(c, [[380,348],[540,226],[640,348]], level.hill2);
  if (!has('snowcap')) poly(c, [[300,196],[330,226],[312,232],[298,220],[282,230],[270,224]], '#ffffff');
  poly(c, [[120,214],[142,238],[126,242],[112,232],[100,240]], 'rgba(255,255,255,.9)');

  // Lighthouse on its rock, left.
  poly(c, [[28,368],[150,368],[128,330],[52,330]], '#6b5a4e');
  poly(c, [[52,368],[128,368],[118,344],[62,344]], '#7d6a5c');
  c.fillStyle = '#f7f1e3'; poly(c, [[66,336],[114,336],[106,196],[74,196]], '#f7f1e3');
  poly(c, [[70,300],[110,300],[108,268],[72,268]], has('lampStripe') ? '#2e7d9b' : '#d94f3d');
  poly(c, [[73,238],[107,238],[106,214],[74,214]], has('lampStripe') ? '#2e7d9b' : '#d94f3d');
  c.fillStyle = '#33455e'; rr(c, 68, 186, 44, 12, 3); c.fill();
  windowRect(c, 81, 204, 18, 20, !has('lampWindow'));
  circ(c, 90, 172, 15, '#ffd97a'); circ(c, 90, 172, 15, 'rgba(255,217,122,.35)');
  poly(c, [[70,162],[110,162],[90,140]], '#33455e');
  c.strokeStyle = '#33455e'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(90, 140); c.lineTo(90, 124); c.stroke();
  poly(c, [[90,124],[122,132],[90,142]], has('flag') ? '#7a4a9b' : '#e4572e');
  windowRect(c, 82, 312, 16, 18, true);

  // Houses along the quay.
  const house = (x, y, w, h, wall, roof, lit) => {
    c.fillStyle = wall; rr(c, x, y, w, h, 3); c.fill();
    poly(c, [[x - 8, y + 4],[x + w / 2, y - 34],[x + w + 8, y + 4]], roof);
    c.fillStyle = '#6b4a32'; rr(c, x + w / 2 - 10, y + h - 34, 20, 34, 8); c.fill();
    circ(c, x + w / 2 + 5, y + h - 18, 2.4, '#f2c14e');
    windowRect(c, x + 12, y + 16, 18, 20, lit);
    windowRect(c, x + w - 30, y + 16, 18, 20, !lit);
  };
  // Chimney + smoke (smoke can vanish).
  c.fillStyle = '#8a5a44'; rr(c, 222, 242, 16, 30, 2); c.fill();
  if (!has('smoke')) {
    for (let i = 0; i < 4; i++) circ(c, 230 - i * 6, 232 - i * 15, 8 + i * 3.4, 'rgba(255,255,255,.78)');
  }
  house(206, 286, 104, 78, level.wall, '#3f6d8e', true);
  // Round window on the first house (can go dark).
  circ(c, 252, 318, 13, '#5a4232'); circ(c, 252, 318, 10, has('roundWin') ? '#33455e' : '#ffd97a');
  house(338, 292, 108, 72, level.wall2, has('roof') ? '#2e7d6b' : level.roofA, false);
  house(458, 300, 92, 64, level.wall, level.roofB, true);

  // Market stall with striped awning in front of the third house.
  c.fillStyle = '#7a5236'; rr(c, 440, 340, 76, 26, 3); c.fill();
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? (has('awning') ? '#2e7d9b' : '#e4572e') : '#fdf3e3';
    poly(c, [[434 + i * 18, 322],[452 + i * 18, 322],[456 + i * 18, 342],[438 + i * 18, 342]], c.fillStyle);
  }
  for (let i = 0; i < 6; i++) circ(c, 452 + i * 12, 352, 6, ['#e4572e','#f2c14e','#7fb069'][i % 3]);

  // Apple tree, right.
  c.fillStyle = '#6b4a32'; rr(c, 560, 316, 13, 52, 5); c.fill();
  for (const [x, y, r] of [[566,286,40],[536,306,28],[596,306,28],[566,262,30]]) circ(c, x, y, r, '#3f7d4e');
  for (const [x, y, r] of [[552,272,26],[584,280,24]]) circ(c, x, y, r, '#4c945e');
  if (!has('apples')) {
    for (const [x, y] of [[540,292],[566,268],[590,296],[556,314],[580,318],[566,292]])
      circ(c, x, y, 6, '#d94f3d');
  }

  // Crates by the lighthouse path (one can go missing).
  const crate = (x, y, s) => {
    c.fillStyle = '#b07d4f'; rr(c, x, y, s, s, 3); c.fill();
    c.strokeStyle = '#8a5f38'; c.lineWidth = 2.4; rr(c, x, y, s, s, 3); c.stroke();
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + s, y + s);
    c.moveTo(x + s, y); c.lineTo(x, y + s); c.stroke();
  };
  crate(132, 338, 34); crate(168, 344, 28);
  if (!has('crates')) crate(140, 306, 30);

  // Quay and sea.
  c.fillStyle = '#9a7b5f'; c.fillRect(0, 364, PANEL.w, 20);
  c.fillStyle = '#b08d6c'; c.fillRect(0, 364, PANEL.w, 6);
  for (let x = 8; x < PANEL.w; x += 42) { c.fillStyle = 'rgba(90,66,50,.35)'; c.fillRect(x, 370, 3, 12); }
  const sea = c.createLinearGradient(0, 384, 0, PANEL.h);
  sea.addColorStop(0, level.sea[0]); sea.addColorStop(1, level.sea[1]);
  c.fillStyle = sea; c.fillRect(0, 384, PANEL.w, PANEL.h - 384);
  c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2.4; c.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = (i * 97 + 30) % 610, y = 398 + (i * 29) % 66, w = 16 + (i % 4) * 7;
    const bob = Math.sin(t * 1.6 + i) * 2;
    c.beginPath(); c.moveTo(x, y + bob); c.quadraticCurveTo(x + w / 2, y - 4 + bob, x + w, y + bob); c.stroke();
  }
  // Sun glitter path.
  c.fillStyle = 'rgba(255,217,122,.28)';
  for (let i = 0; i < 8; i++) rr(c, 66 + (i % 3) * 14, 392 + i * 11, 44 - i * 3, 4, 2), c.fill();

  // Big sailboat.
  c.strokeStyle = '#5a4232'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(208, 452); c.lineTo(208, 336); c.stroke();
  poly(c, [[214,344],[214,430],[272,430]], '#fdf6e9');
  poly(c, [[202,352],[202,430],[152,430]], '#f3e2c2');
  poly(c, [[214,386],[214,406],[244,406]], has('sail') ? '#2e7d6b' : '#e4572e');
  poly(c, [[208,336],[234,344],[208,354]], '#f2c14e');
  poly(c, [[140,434],[284,434],[262,458],[162,458]], '#8a4a32');
  c.fillStyle = '#a85f40'; c.fillRect(146, 434, 132, 6);
  circ(c, 190, 446, 5, '#ffd97a'); circ(c, 216, 446, 5, '#ffd97a'); circ(c, 242, 446, 5, '#ffd97a');

  // Little boat (can be repainted).
  poly(c, [[292,438],[372,438],[356,460],[308,460]], has('hull') ? '#7a4a9b' : '#2e7d9b');
  c.strokeStyle = '#5a4232'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(332, 438); c.lineTo(332, 398); c.stroke();
  poly(c, [[336,402],[336,434],[362,434]], '#fdf6e9');
  circ(c, 318, 424, 7, '#f2c14e'); // fisher's hat
  c.fillStyle = '#33455e'; rr(c, 312, 430, 13, 12, 4); c.fill();

  // Pier, lanterns (one can go out), cat, fish, buoy.
  c.fillStyle = '#7a5c42'; c.fillRect(420, 452, 220, 10);
  for (let x = 436; x < 640; x += 44) c.fillRect(x, 452, 8, 24);
  const lantern = (x, lit) => {
    c.strokeStyle = '#33455e'; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(x, 452); c.lineTo(x, 416); c.stroke();
    if (lit) circ(c, x, 406, 17, 'rgba(255,217,122,.4)');
    c.fillStyle = lit ? '#ffd97a' : '#5a6b7d'; rr(c, x - 8, 396, 16, 20, 4); c.fill();
    poly(c, [[x - 11, 398],[x + 11, 398],[x, 386]], '#33455e');
  };
  lantern(452, true); lantern(516, !has('lantern')); lantern(580, true);
  if (!has('cat')) {
    c.fillStyle = '#2c2c34';
    c.beginPath(); c.ellipse(452, 446, 15, 9, 0, 0, 7); c.fill();
    circ(c, 466, 438, 8, '#2c2c34');
    poly(c, [[460,434],[462,424],[467,432]], '#2c2c34');
    poly(c, [[468,432],[473,424],[474,434]], '#2c2c34');
    c.strokeStyle = '#2c2c34'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(438, 444); c.quadraticCurveTo(426, 430, 432, 418); c.stroke();
    circ(c, 464, 437, 1.6, '#ffd97a'); circ(c, 470, 437, 1.6, '#ffd97a');
  }
  if (!has('fish')) {
    const fy = 438 + Math.sin(t * 2.4) * 3;
    c.save(); c.translate(120, fy); c.rotate(-.5);
    c.fillStyle = '#f2845c';
    c.beginPath(); c.ellipse(0, 0, 20, 9, 0, 0, 7); c.fill();
    poly(c, [[-18,0],[-32,-11],[-32,11]], '#e4572e');
    circ(c, 11, -2, 2.6, '#2c2c34'); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.2;
    c.beginPath(); c.ellipse(120, 456, 22, 5, 0, 0, 7); c.stroke();
  }
  const by = 438 + Math.sin(t * 1.8 + 2) * 3;
  poly(c, [[578,by + 14],[606,by + 14],[598,by - 12],[586,by - 12]], has('buoy') ? '#3f8e6d' : '#d94f3d');
  c.fillStyle = '#fdf6e9'; c.fillRect(583, by - 2, 18, 7);
  circ(c, 592, by - 17, 5, '#ffd97a');

  // Frame.
  c.strokeStyle = 'rgba(16,24,38,.55)'; c.lineWidth = 3;
  c.strokeRect(1.5, 1.5, PANEL.w - 3, PANEL.h - 3);
  c.restore();
}
