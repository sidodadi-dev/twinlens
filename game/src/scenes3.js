// Plates 9-12 of the atlas.
import * as P from './paint.js';
const has = (d, id) => d.has(id);

function paintSpace(c, d, rng) {
  P.sky(c, '#0d1230', '#1d2a52', '#2c3e6e');
  for (let i = 0; i < 130; i++) {
    const sx = rng() * P.W, sy = rng() * P.H;
    P.disc(c, sx, sy, rng() * 1.9 + 0.6, 'rgba(255,246,216,.9)');
    if (i % 17 === 0) P.star(c, sx, sy, 6, 'rgba(255,246,216,.9)');
  }
  // ringed planet
  const px = 452, py = 128;
  P.disc(c, px, py, 74, has(d, 'planet-color') ? '#7fd4c1' : '#e8a7c3');
  P.ellipse(c, px - 24, py - 20, 34, 15, 'rgba(255,255,255,.30)', -0.4);
  P.ellipse(c, px + 20, py + 28, 40, 14, 'rgba(160,80,120,.35)', -0.25);
  P.ellipse(c, px + 34, py - 34, 20, 10, 'rgba(160,80,120,.30)', -0.4);
  c.save();
  c.translate(px, py); c.rotate(-0.32);
  c.strokeStyle = '#f2d9a8'; c.lineWidth = 13;
  c.beginPath(); c.ellipse(0, 0, 118, 30, 0, 0.15, Math.PI - 0.15); c.stroke();
  c.strokeStyle = '#e8c98f';
  c.beginPath(); c.ellipse(0, 0, 118, 30, 0, Math.PI + 0.15, Math.PI * 2 - 0.15); c.stroke();
  c.restore();
  if (!has(d, 'planet-moon-gone')) { P.disc(c, 336, 66, 15, '#d8dee8'); P.disc(c, 331, 62, 4, '#b8c2d0'); }
  // small moon foreground
  P.poly(c, [[0, 441], [0, 392], [180, 368], [380, 392], [588, 374], [588, 441]], '#8d99ae');
  for (const [cx2, cy2, r] of [[90, 414, 20], [250, 424, 14], [470, 416, 24], [540, 398, 12]]) {
    P.ellipse(c, cx2, cy2, r, r * 0.42, '#76839a');
    P.ellipse(c, cx2, cy2 - 2, r * 0.8, r * 0.32, '#9fb0c2');
  }
  // rocket
  const rx = 150, ry = 300;
  P.poly(c, [[rx - 26, ry], [rx + 26, ry], [rx + 20, ry - 108], [rx, ry - 152], [rx - 20, ry - 108]], '#f2f0e8');
  P.poly(c, [[rx - 20, ry - 108], [rx + 20, ry - 108], [rx, ry - 152]], '#d64533');
  P.disc(c, rx, ry - 82, 15, '#7fd4e8');
  P.ring(c, rx, ry - 82, 15, '#b8b2a4', 5);
  P.poly(c, [[rx - 24, ry - 6], [rx - 52, ry + 26], [rx - 24, ry + 26]], '#d64533');
  P.poly(c, [[rx + 24, ry - 6], [rx + 52, ry + 26], [rx + 24, ry + 26]], '#d64533');
  P.rect(c, rx - 26, ry - 34, 52, 12, has(d, 'rocket-stripe') ? '#1f7a72' : '#e0aa3e');
  if (!has(d, 'rocket-star-gone')) P.star(c, rx, ry - 52, 10, '#d64533');
  if (has(d, 'rocket-flame')) {
    P.poly(c, [[rx - 16, ry + 28], [rx + 16, ry + 28], [rx, ry + 78]], '#f2762e');
    P.poly(c, [[rx - 9, ry + 28], [rx + 9, ry + 28], [rx, ry + 60]], '#ffd66e');
  }
  // astronaut
  const ax = 330, ay = 330;
  P.rrect(c, ax - 20, ay - 52, 40, 54, 14, '#f2f0e8');
  P.disc(c, ax, ay - 70, 22, '#f2f0e8');
  P.ellipse(c, ax, ay - 70, 15, 13, '#2c4a6e');
  P.ellipse(c, ax - 5, ay - 76, 6, 4, 'rgba(255,255,255,.75)', -0.5);
  P.rrect(c, ax - 34, ay - 56, 14, 44, 6, '#d8d2c2');
  P.line(c, ax + 20, ay - 44, ax + 44, ay - 66, '#f2f0e8', 13);
  P.line(c, ax - 20, ay - 44, ax - 38, ay - 22, '#f2f0e8', 13);
  P.line(c, ax - 10, ay + 2, ax - 14, ay + 34, '#f2f0e8', 14);
  P.line(c, ax + 12, ay + 2, ax + 20, ay + 34, '#f2f0e8', 14);
  P.rrect(c, ax - 14, ay - 44, 28, 22, 5, '#c9d4e0');
  P.disc(c, ax - 6, ay - 36, 4, '#d64533'); P.disc(c, ax + 6, ay - 36, 4, '#2e9db8');
  if (!has(d, 'astro-flag-gone')) {
    P.line(c, ax + 44, ay - 66, ax + 44, ay - 116, '#b8b2a4', 4);
    P.poly(c, [[ax + 44, ay - 116], [ax + 80, ay - 108], [ax + 44, ay - 96]], '#1f7a72');
    P.star(c, ax + 58, ay - 106, 7, '#ffd66e');
  }
  // satellite + UFO + comet + Earth
  const sx2 = 512, sy2 = 300;
  P.rrect(c, sx2 - 16, sy2 - 14, 32, 28, 6, '#c9d4e0');
  const panelCol = has(d, 'satellite-panels') ? '#e0aa3e' : '#3a6ea8';
  P.rrect(c, sx2 - 72, sy2 - 12, 50, 24, 4, panelCol);
  P.rrect(c, sx2 + 22, sy2 - 12, 50, 24, 4, panelCol);
  for (let i = 1; i < 4; i++) {
    P.line(c, sx2 - 72 + i * 12, sy2 - 12, sx2 - 72 + i * 12, sy2 + 12, 'rgba(255,255,255,.4)', 2);
    P.line(c, sx2 + 22 + i * 12, sy2 - 12, sx2 + 22 + i * 12, sy2 + 12, 'rgba(255,255,255,.4)', 2);
  }
  P.disc(c, sx2, sy2, 7, '#d64533');
  P.line(c, sx2, sy2 + 14, sx2, sy2 + 34, '#b8b2a4', 4);
  P.disc(c, sx2, sy2 + 38, 5, '#ffd66e');
  if (has(d, 'ufo-added')) {
    P.ellipse(c, 238, 96, 46, 15, '#9fb4c8');
    P.ellipse(c, 238, 84, 24, 15, 'rgba(127,212,232,.85)');
    for (let i = 0; i < 5; i++) P.disc(c, 208 + i * 15, 102, 4, '#ffd66e');
    P.poly(c, [[222, 108], [254, 108], [272, 168], [204, 168]], 'rgba(255,240,180,.20)');
  }
  if (!has(d, 'comet-gone')) {
    P.disc(c, 96, 96, 10, '#eaf6ff');
    P.poly(c, [[92, 90], [30, 52], [44, 44], [100, 84]], 'rgba(160,210,240,.55)');
    P.poly(c, [[94, 102], [36, 84], [42, 74], [100, 94]], 'rgba(160,210,240,.35)');
  }
  P.disc(c, 548, 52, 24, '#3a7bd6');
  P.ellipse(c, 540, 44, 13, 8, '#4d9e57', -0.4);
  P.ellipse(c, 558, 60, 10, 7, '#4d9e57', 0.4);
  P.ellipse(c, 546, 64, 8, 4, 'rgba(255,255,255,.8)');
  P.vignette(c);
}

function paintBakery(c, d, rng) {
  P.sky(c, '#f7e3c2', '#fbeecb', '#fdf6e0');
  // shopfront wall
  P.rect(c, 0, 60, P.W, 381, '#f2d8b8');
  for (let y = 84; y < 441; y += 30) P.line(c, 0, y, P.W, y, 'rgba(190,150,100,.35)', 2.4);
  // sign
  P.rrect(c, 124, 18, 340, 56, 14, '#7a4a2b');
  P.rrect(c, 132, 26, 324, 40, 10, '#8a5a35');
  c.fillStyle = '#fbeecb'; c.font = 'bold 27px Georgia'; c.textAlign = 'center';
  c.fillText('THE GOLDEN CRUST', 294, 56);
  if (!has(d, 'sign-wheat-gone')) {
    for (const sx of [142, 446]) {
      P.line(c, sx, 62, sx, 34, '#e0aa3e', 3.4);
      for (let i = 0; i < 4; i++) {
        P.ellipse(c, sx - 6, 56 - i * 7, 7, 3.6, '#e8c96a', -0.7);
        P.ellipse(c, sx + 6, 56 - i * 7, 7, 3.6, '#e8c96a', 0.7);
      }
    }
  }
  // awning
  for (let i = 0; i < 10; i++) {
    const ax = 46 + i * 50;
    P.poly(c, [[ax, 128], [ax + 50, 128], [ax + 42, 92], [ax + 8, 92]],
      i % 2 ? '#f7f2df' : (has(d, 'awning-stripe') ? '#1f7a72' : '#c23b4e'));
    P.ellipse(c, ax + 25, 128, 25, 9, i % 2 ? '#f7f2df' : (has(d, 'awning-stripe') ? '#1f7a72' : '#c23b4e'));
  }
  // big window
  P.rrect(c, 56, 140, 380, 238, 10, '#8a5a35');
  P.rrect(c, 66, 150, 360, 218, 8, '#fdf0d0');
  P.poly(c, [[90, 368], [210, 150], [268, 150], [148, 368]], 'rgba(180,220,235,.28)');
  P.poly(c, [[300, 368], [392, 150], [420, 150], [328, 368]], 'rgba(180,220,235,.20)');
  // shelves of bread + cakes inside window
  const shelf = (y) => P.rect(c, 78, y, 336, 9, '#a8763e');
  const loaf = (x, y, s, col = '#d9a45b') => {
    P.ellipse(c, x, y, 24 * s, 14 * s, col);
    for (let i = 0; i < 3; i++) P.line(c, x - 12 * s + i * 12 * s, y - 10 * s, x - 6 * s + i * 12 * s, y - 4 * s, '#b57f3a', 2.6);
  };
  shelf(226); shelf(300); shelf(362);
  loaf(116, 212, 1); loaf(176, 212, 0.9);
  if (!has(d, 'loaf-gone')) loaf(236, 212, 1);
  // croissants
  const croissant = (x, y, s) => {
    P.ellipse(c, x, y, 20 * s, 11 * s, '#e0aa5e');
    P.ellipse(c, x - 18 * s, y + 4 * s, 10 * s, 7 * s, '#d99a45', 0.6);
    P.ellipse(c, x + 18 * s, y + 4 * s, 10 * s, 7 * s, '#d99a45', -0.6);
    P.line(c, x - 7 * s, y - 9 * s, x - 7 * s, y + 8 * s, '#b57f3a', 2.6);
    P.line(c, x + 7 * s, y - 9 * s, x + 7 * s, y + 8 * s, '#b57f3a', 2.6);
  };
  croissant(310, 214, 1); croissant(376, 214, 0.9);
  // cakes row
  const cake = (x, y, col, cherry) => {
    P.rrect(c, x - 26, y - 34, 52, 34, 6, col);
    P.rrect(c, x - 26, y - 44, 52, 14, 6, '#fff8ec');
    if (cherry) P.disc(c, x, y - 50, 7, '#c23b4e');
    P.ellipse(c, x, y + 3, 34, 6, '#d8c8ae');
  };
  cake(122, 296, '#f2a7c3', true);
  cake(208, 296, has(d, 'cake-color') ? '#7fd4c1' : '#a86b4a', true);
  cake(294, 296, '#f7e3a8', !has(d, 'cherry-gone'));
  cake(378, 296, '#b388e8', true);
  // cupcakes + jars bottom shelf
  for (let i = 0; i < 5; i++) {
    const ux = 104 + i * 44;
    P.poly(c, [[ux - 13, 358], [ux + 13, 358], [ux + 9, 332], [ux - 9, 332]], '#c98f55');
    P.disc(c, ux, 328, 14, ['#f2a7c3', '#fff8ec', '#a86b4a', '#f2a7c3', '#fff8ec'][i]);
    P.disc(c, ux, 314, 5, '#c23b4e');
  }
  const jar = (x, col) => {
    P.rrect(c, x - 15, 318, 30, 44, 7, 'rgba(200,230,240,.75)');
    P.rrect(c, x - 15, 334, 30, 28, 7, col);
    P.rect(c, x - 16, 310, 32, 10, '#8a5a35');
  };
  jar(340, '#e08a3c'); jar(384, '#c23b4e');
  if (has(d, 'extra-jar')) jar(296, '#7fb069');
  // door with bell + cat in window corner
  P.rrect(c, 462, 140, 88, 238, 10, has(d, 'bakery-door') ? '#1f7a72' : '#7a4a2b');
  P.rrect(c, 476, 158, 60, 96, 8, '#fdf0d0');
  P.poly(c, [[484, 254], [528, 158], [536, 158], [496, 254]], 'rgba(180,220,235,.30)');
  P.disc(c, 534, 272, 6, '#e0aa3e');
  P.rrect(c, 476, 292, 60, 30, 6, '#f7f2df');
  c.fillStyle = '#7a4a2b'; c.font = 'bold 16px Georgia';
  c.fillText(has(d, 'open-sign') ? 'CLOSED' : 'OPEN', 506, 313);
  if (!has(d, 'window-cat-gone')) P.cat(c, 392, 352, 0.78, '#e08a3c');
  // pavement, planters, bicycle wheel hint, hanging lamp
  P.rect(c, 0, 378, P.W, 63, '#cbb894');
  for (let x = 0; x < P.W; x += 74) P.line(c, x, 378, x - 18, 441, 'rgba(140,115,80,.5)', 3);
  const planter = (x, col) => {
    P.poly(c, [[x - 24, 430], [x + 24, 430], [x + 17, 394], [x - 17, 394]], '#b5533c');
    for (let i = 0; i < 4; i++) P.flower(c, x - 16 + i * 11, 400, 0.95, col);
  };
  planter(40, '#f2a7c3');
  planter(548, has(d, 'bakery-flowers') ? '#b388e8' : '#ffd66e');
  P.line(c, 294, 92, 294, 116, '#5d4028', 3.4);
  if (!has(d, 'lamp-gone')) {
    P.disc(c, 294, 128, 24, 'rgba(255,214,110,.4)');
    P.disc(c, 294, 128, 11, '#ffe9a8');
    P.poly(c, [[280, 120], [308, 120], [294, 106]], '#5d4028');
  }
  void rng;
  P.vignette(c);
}

function paintRainy(c, d, rng) {
  P.sky(c, '#5d6b7e', '#7d8b9a', '#9fb0bc');
  P.cloud(c, 110, 54, 1.05, 'rgba(70,80,95,.95)');
  P.cloud(c, 330, 40, 0.9, 'rgba(80,92,108,.95)');
  P.cloud(c, 516, 66, 0.85, 'rgba(70,80,95,.95)');
  // buildings
  const building = (x, w, top, col) => {
    P.rect(c, x, top, w, 356 - top, col);
    for (let wy = top + 18; wy < 330; wy += 38) {
      for (let wx = x + 14; wx < x + w - 22; wx += 34) {
        P.windowLit(c, wx, wy, 20, 26, rng() > 0.42, 'rgba(40,48,60,.65)');
      }
    }
  };
  building(0, 150, 96, '#7a6a72');
  building(156, 140, 70, '#6e7d8a');
  building(302, 136, 104, '#7d7468');
  building(444, 144, 82, '#66788a');
  // shop awnings at street level
  for (const [ax, col] of [[8, '#1f7a72'], [164, '#c23b4e'], [310, '#e0aa3e'], [452, '#5d6b9e']]) {
    P.poly(c, [[ax, 330], [ax + 128, 330], [ax + 114, 302], [ax + 14, 302]], col);
  }
  // street + puddles
  P.rect(c, 0, 356, P.W, 85, '#4e5a66');
  P.rect(c, 0, 356, P.W, 7, '#68788a');
  const puddle = (x, y, rx) => {
    P.ellipse(c, x, y, rx, rx * 0.24, '#8fb8cc');
    P.ellipse(c, x - rx * 0.3, y - 2, rx * 0.4, rx * 0.09, 'rgba(255,255,255,.55)');
    P.ring(c, x + rx * 0.35, y, 9, 'rgba(255,255,255,.65)', 2);
    P.ring(c, x - rx * 0.5, y + 3, 6, 'rgba(255,255,255,.5)', 2);
  };
  puddle(120, 408, 66); puddle(330, 424, 80); puddle(500, 404, 58);
  if (has(d, 'extra-puddle')) puddle(228, 386, 44);
  // tram tracks
  P.line(c, 0, 432, P.W, 432, '#8fa3b5', 4);
  P.line(c, 0, 420, P.W, 420, '#8fa3b5', 4);
  // people with umbrellas
  const walker = (x, y, coat, umb, flip = 1) => {
    P.line(c, x, y - 58, x + 26 * flip, y - 108, '#33414f', 4);
    c.fillStyle = umb;
    c.beginPath();
    c.arc(x + 8 * flip, y - 104, 52, Math.PI, 0);
    c.closePath(); c.fill();
    for (let i = 0; i < 4; i++) P.ellipse(c, x + 8 * flip - 39 + i * 26, y - 104, 13, 6, umb);
    P.disc(c, x, y - 82, 12, '#e8b98d');
    P.poly(c, [[x - 15, y - 8], [x + 15, y - 8], [x + 11, y - 70], [x - 11, y - 70]], coat);
    P.line(c, x - 6, y - 8, x - 14 * flip, y + 16, '#33414f', 8);
    P.line(c, x + 7, y - 8, x + 16 * flip, y + 14, '#33414f', 8);
    P.rrect(c, x - 22 * flip, y + 14, 20, 8, 3, '#c23b4e');
    P.rrect(c, x + 8 * flip, y + 12, 20, 8, 3, '#c23b4e');
  };
  walker(150, 392, '#c23b4e', has(d, 'umbrella-color') ? '#f2d24b' : '#1f7a72');
  walker(356, 398, '#33414f', '#7a4a8e', -1);
  if (!has(d, 'walker-gone')) walker(492, 388, '#e08a3c', '#5d8aa8');
  // child with paper boat + dog in raincoat
  const kx = 246, ky = 404;
  P.disc(c, kx, ky - 44, 11, '#e8b98d');
  P.ellipse(c, kx, ky - 52, 13, 8, '#f2d24b');
  P.poly(c, [[kx - 13, ky], [kx + 13, ky], [kx + 10, ky - 34], [kx - 10, ky - 34]], '#f2d24b');
  P.line(c, kx + 10, ky - 26, kx + 30, ky - 12, '#e8c93e', 8);
  if (!has(d, 'paper-boat-gone')) {
    P.poly(c, [[292, 416], [322, 416], [314, 404], [300, 404]], '#ffffff');
    P.poly(c, [[307, 404], [307, 390], [318, 404]], '#f4ead3');
  }
  const dx = 66, dy = 402;
  P.ellipse(c, dx, dy, 27, 16, has(d, 'dog-coat') ? '#c23b4e' : '#f2d24b');
  P.disc(c, dx + 27, dy - 13, 13, '#c9a06a');
  P.ellipse(c, dx + 22, dy - 24, 6, 11, '#a87f4e', 0.4);
  P.disc(c, dx + 31, dy - 15, 2.6, '#1d2a3a');
  P.curve(c, [[dx - 26, dy - 6], [dx - 40, dy - 20], [dx - 36, dy - 34]], '#c9a06a', 7);
  for (const lx of [-16, 14]) P.line(c, dx + lx, dy + 13, dx + lx, dy + 27, '#c9a06a', 7);
  // lamps, post box, cat under awning
  P.lampPost(c, 36, 392, 0.95, true);
  P.lampPost(c, 556, 392, 0.95, !has(d, 'rain-lamp-out'));
  P.rrect(c, 420, 356, 34, 52, 8, '#c23b4e');
  P.rrect(c, 426, 366, 22, 7, 3, '#5d1f28');
  P.disc(c, 437, 392, 8, '#f4ead3');
  if (has(d, 'postbox-letter')) P.rrect(c, 428, 352, 18, 12, 2, '#ffffff');
  if (!has(d, 'rain-cat-gone')) P.cat(c, 204, 340, 0.7, '#3a3f4a');
  // rain streaks
  c.strokeStyle = 'rgba(220,238,248,.55)'; c.lineWidth = 2.2; c.lineCap = 'round';
  for (let i = 0; i < 110; i++) {
    const rx = rng() * (P.W + 40) - 20, ry = rng() * P.H;
    c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 5, ry + 15); c.stroke();
  }
  P.vignette(c);
}

function paintLibrary(c, d, rng) {
  P.sky(c, '#4a3a2e', '#5d4636', '#6e5442');
  P.rect(c, 0, 372, P.W, 69, '#7a5a3c');
  for (let x = 0; x < P.W; x += 64) P.line(c, x, 372, x - 26, 441, 'rgba(70,48,28,.55)', 3.4);
  // tall window with moon + rain of stars
  P.rrect(c, 424, 36, 128, 236, 60, '#6e4a2e');
  P.rrect(c, 434, 46, 108, 216, 52, '#1d2a4a');
  for (let i = 0; i < 34; i++) P.disc(c, 442 + rng() * 92, 54 + rng() * 196, rng() * 1.7 + 0.7, 'rgba(255,246,216,.9)');
  if (has(d, 'library-moon-full')) P.moon(c, 500, 96, 24, false);
  else P.crescentMoon(c, 500, 96, 24, '#1d2a4a');
  P.line(c, 488, 46, 488, 262, '#6e4a2e', 7);
  P.line(c, 434, 156, 542, 156, '#6e4a2e', 7);
  if (!has(d, 'curtain-gone')) {
    P.poly(c, [[434, 46], [466, 46], [458, 262], [434, 262]], '#8e3b4e');
    P.poly(c, [[542, 46], [514, 46], [520, 262], [542, 262]], '#8e3b4e');
  }
  // bookshelves
  const shelfUnit = (x, y, w, rows, seedShift) => {
    P.rect(c, x, y, w, rows * 62 + 14, '#5d4028');
    const cols = ['#c23b4e', '#1f7a72', '#e0aa3e', '#5d6b9e', '#7a4a8e', '#b5533c', '#4d8f57', '#d97b3c'];
    for (let r = 0; r < rows; r++) {
      const sy = y + 10 + r * 62;
      let bx = x + 10;
      let i = seedShift + r * 7;
      while (bx < x + w - 26) {
        const bw = 13 + ((i * 37) % 9);
        const bh = 40 + ((i * 23) % 10);
        if (!(has(d, 'book-gap') && x === 30 && r === 1 && bx > x + 96 && bx < x + 130)) {
          P.rrect(c, bx, sy + 50 - bh, bw, bh, 2, cols[i % cols.length]);
          P.line(c, bx + 3, sy + 50 - bh + 8, bx + bw - 3, sy + 50 - bh + 8, 'rgba(255,240,200,.65)', 2.4);
        }
        bx += bw + 3;
        i++;
      }
      P.rect(c, x + 4, sy + 50, w - 8, 8, '#7a5636');
    }
  };
  shelfUnit(30, 36, 196, 4, 3);
  shelfUnit(240, 36, 164, 3, 11);
  // globe on stand
  const gx = 322, gy = 300;
  P.disc(c, gx, gy, 42, '#7fb8d6');
  P.ellipse(c, gx - 16, gy - 14, 20, 13, '#4d9e57', -0.4);
  P.ellipse(c, gx + 18, gy + 16, 17, 11, '#4d9e57', 0.4);
  P.ellipse(c, gx + 22, gy - 22, 11, 8, '#74a854', 0.3);
  if (has(d, 'globe-continent')) P.ellipse(c, gx - 4, gy + 26, 15, 9, '#4d9e57', -0.2);
  c.strokeStyle = '#b8862f'; c.lineWidth = 4;
  c.beginPath(); c.ellipse(gx, gy, 50, 42, 0.42, 0, Math.PI * 2); c.stroke();
  P.line(c, gx, gy + 44, gx, gy + 66, '#6e4a2e', 7);
  P.ellipse(c, gx, gy + 70, 34, 8, '#6e4a2e');
  // armchair + reader cat + lamp
  const ax = 120, ay = 404;
  P.rrect(c, ax - 58, ay - 108, 116, 96, 26, has(d, 'chair-color') ? '#1f7a72' : '#8e3b4e');
  P.rrect(c, ax - 70, ay - 58, 30, 62, 14, has(d, 'chair-color') ? '#1a6a62' : '#7d3244');
  P.rrect(c, ax + 40, ay - 58, 30, 62, 14, has(d, 'chair-color') ? '#1a6a62' : '#7d3244');
  P.rrect(c, ax - 44, ay - 44, 88, 34, 12, has(d, 'chair-color') ? '#2a8f84' : '#a34a5e');
  P.rect(c, ax - 52, ay - 6, 12, 16, '#5d4028'); P.rect(c, ax + 40, ay - 6, 12, 16, '#5d4028');
  if (!has(d, 'chair-cat-gone')) P.cat(c, ax, ay - 52, 0.92, '#e8e2d4');
  if (has(d, 'cushion-added')) P.rrect(c, ax + 22, ay - 88, 34, 34, 10, '#e0aa3e');
  // floor lamp
  const lx = 216;
  P.line(c, lx, 424, lx, 300, '#b8862f', 6);
  P.ellipse(c, lx, 428, 26, 7, '#8a6530');
  if (!has(d, 'library-lamp-out')) P.disc(c, lx, 282, 46, 'rgba(255,214,110,.35)');
  P.poly(c, [[lx - 30, 300], [lx + 30, 300], [lx + 19, 258], [lx - 19, 258]],
    has(d, 'library-lamp-out') ? '#9a8a72' : '#f2c96a');
  // side table: teapot, cup, stack of books, candle
  P.rrect(c, 438, 352, 116, 12, 5, '#6e4a2e');
  P.line(c, 452, 364, 446, 424, '#5d4028', 8);
  P.line(c, 540, 364, 546, 424, '#5d4028', 8);
  P.ellipse(c, 478, 336, 24, 17, '#7fb8d6');
  P.poly(c, [[498, 330], [516, 322], [500, 342]], '#7fb8d6');
  P.curve(c, [[456, 328], [442, 322], [448, 340]], '#5d8aa8', 5);
  P.disc(c, 478, 318, 6, '#5d8aa8');
  if (has(d, 'steam-added')) {
    P.curve(c, [[472, 308], [466, 292], [474, 278]], 'rgba(255,255,255,.8)', 3.4);
    P.curve(c, [[486, 308], [492, 292], [484, 278]], 'rgba(255,255,255,.8)', 3.4);
  }
  const stackCols = ['#c23b4e', '#1f7a72', '#e0aa3e'];
  const stackN = has(d, 'book-stack') ? 4 : 3;
  for (let i = 0; i < stackN; i++) {
    P.rrect(c, 516 - i * 3, 340 - i * 15, 40, 14, 3, stackCols[i % 3]);
  }
  // rug + sleeping dog + clock
  P.ellipse(c, 294, 420, 168, 24, '#8e3b4e');
  P.ellipse(c, 294, 420, 138, 18, '#a34a5e');
  P.ellipse(c, 294, 420, 104, 13, '#c96a7a');
  if (!has(d, 'dog-gone')) {
    P.ellipse(c, 250, 414, 40, 17, '#c9a06a');
    P.disc(c, 288, 408, 15, '#c9a06a');
    P.ellipse(c, 282, 398, 7, 12, '#a87f4e', 0.4);
    P.curve(c, [[212, 410], [196, 402], [200, 392]], '#c9a06a', 7);
    P.line(c, 276, 406, 284, 406, '#5d4028', 3);
  }
  const ckx = 322, cky = 96;
  P.disc(c, ckx, cky, 34, '#f7f2df');
  P.ring(c, ckx, cky, 34, '#6e4a2e', 7);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    P.disc(c, ckx + Math.cos(a) * 26, cky + Math.sin(a) * 26, 2.4, '#6e4a2e');
  }
  const hourA = has(d, 'clock-time') ? -0.5 : -2.2;
  P.line(c, ckx, cky, ckx + Math.cos(hourA) * 17, cky + Math.sin(hourA) * 17, '#3c2c1e', 5);
  P.line(c, ckx, cky, ckx + 8, cky - 24, '#3c2c1e', 3.6);
  P.disc(c, ckx, cky, 4, '#b8862f');
  // ladder against shelf
  P.line(c, 206, 372, 238, 60, '#8a653c', 7);
  P.line(c, 238, 372, 268, 60, '#8a653c', 7);
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    P.line(c, 206 + 32 * t, 372 - 312 * t, 238 + 30 * t, 372 - 312 * t, '#a8763e', 5);
  }
  P.vignette(c);
}

export const SCENES_3 = [
  {
    id: 'space', name: 'Moon Landing', sub: 'a rocket, a flag & a ringed planet', par: 100,
    diffs: [
      { id: 'planet-color', x: 452, y: 128, r: 62, kind: 'repainted', label: 'the ringed planet changed colour' },
      { id: 'planet-moon-gone', x: 336, y: 66, r: 32, kind: 'missing', label: "the planet's moon vanished" },
      { id: 'rocket-stripe', x: 150, y: 272, r: 38, kind: 'repainted', label: 'the rocket stripe changed colour' },
      { id: 'rocket-star-gone', x: 150, y: 248, r: 30, kind: 'missing', label: 'the rocket star is gone' },
      { id: 'rocket-flame', x: 150, y: 352, r: 40, kind: 'added', label: 'the rocket lit its flame' },
      { id: 'astro-flag-gone', x: 392, y: 222, r: 42, kind: 'missing', label: 'the planted flag vanished' },
      { id: 'satellite-panels', x: 512, y: 300, r: 56, kind: 'repainted', label: 'the satellite panels turned gold' },
      { id: 'ufo-added', x: 238, y: 100, r: 52, kind: 'added', label: 'a UFO arrived' },
      { id: 'comet-gone', x: 72, y: 76, r: 44, kind: 'missing', label: 'the comet streaked away' },
    ],
    paint: paintSpace,
  },
  {
    id: 'bakery', name: 'The Golden Crust', sub: 'cakes, croissants & a window cat', par: 105,
    diffs: [
      { id: 'sign-wheat-gone', x: 294, y: 46, r: 165, kind: 'missing', label: 'the wheat left the sign' },
      { id: 'awning-stripe', x: 294, y: 112, r: 54, kind: 'repainted', label: 'the awning stripes changed colour' },
      { id: 'loaf-gone', x: 236, y: 212, r: 40, kind: 'missing', label: 'a loaf sold out' },
      { id: 'cake-color', x: 208, y: 278, r: 42, kind: 'repainted', label: 'a cake changed colour' },
      { id: 'cherry-gone', x: 294, y: 246, r: 34, kind: 'missing', label: 'a cherry was plucked' },
      { id: 'extra-jar', x: 296, y: 336, r: 36, kind: 'added', label: 'an extra jam jar appeared' },
      { id: 'bakery-door', x: 506, y: 260, r: 52, kind: 'repainted', label: 'the bakery door changed colour' },
      { id: 'open-sign', x: 506, y: 307, r: 36, kind: 'pattern', label: 'the sign flipped to CLOSED' },
      { id: 'window-cat-gone', x: 392, y: 348, r: 38, kind: 'missing', label: 'the window cat slipped away' },
      { id: 'bakery-flowers', x: 548, y: 396, r: 40, kind: 'repainted', label: 'the planter flowers changed colour' },
      { id: 'lamp-gone', x: 294, y: 122, r: 36, kind: 'missing', label: 'the hanging lamp vanished' },
    ],
    paint: paintBakery,
  },
  {
    id: 'rainy', name: 'Rainy Street', sub: 'umbrellas, puddles & a paper boat', par: 105,
    diffs: [
      { id: 'extra-puddle', x: 228, y: 386, r: 44, kind: 'added', label: 'an extra puddle formed' },
      { id: 'umbrella-color', x: 158, y: 288, r: 52, kind: 'repainted', label: 'an umbrella changed colour' },
      { id: 'walker-gone', x: 492, y: 330, r: 54, kind: 'missing', label: 'a walker hurried away' },
      { id: 'paper-boat-gone', x: 307, y: 404, r: 34, kind: 'missing', label: 'the paper boat sailed off' },
      { id: 'dog-coat', x: 66, y: 402, r: 42, kind: 'repainted', label: "the dog's raincoat changed colour" },
      { id: 'rain-lamp-out', x: 556, y: 300, r: 44, kind: 'pattern', label: 'a street lamp went out' },
      { id: 'postbox-letter', x: 437, y: 358, r: 34, kind: 'added', label: 'a letter pokes from the post box' },
      { id: 'rain-cat-gone', x: 204, y: 338, r: 36, kind: 'missing', label: 'the cat under the awning left' },
    ],
    paint: paintRainy,
  },
  {
    id: 'library', name: 'Library Nook', sub: 'books, a globe & a sleeping dog', par: 110,
    diffs: [
      { id: 'library-moon-full', x: 500, y: 96, r: 40, kind: 'pattern', label: 'the crescent became a full moon' },
      { id: 'curtain-gone', x: 488, y: 150, r: 56, kind: 'missing', label: 'the window curtains vanished' },
      { id: 'book-gap', x: 140, y: 132, r: 42, kind: 'missing', label: 'books left a gap on the shelf' },
      { id: 'globe-continent', x: 318, y: 326, r: 40, kind: 'added', label: 'a continent appeared on the globe' },
      { id: 'chair-color', x: 120, y: 348, r: 56, kind: 'repainted', label: 'the armchair changed colour' },
      { id: 'chair-cat-gone', x: 120, y: 352, r: 42, kind: 'missing', label: 'the armchair cat slipped away' },
      { id: 'cushion-added', x: 159, y: 333, r: 36, kind: 'added', label: 'a gold cushion appeared' },
      { id: 'library-lamp-out', x: 216, y: 282, r: 48, kind: 'pattern', label: 'the reading lamp went out' },
      { id: 'steam-added', x: 479, y: 292, r: 36, kind: 'added', label: 'steam rose from the teapot' },
      { id: 'book-stack', x: 536, y: 312, r: 40, kind: 'added', label: 'the book stack grew taller' },
      { id: 'dog-gone', x: 250, y: 410, r: 46, kind: 'missing', label: 'the sleeping dog woke and left' },
      { id: 'clock-time', x: 322, y: 96, r: 42, kind: 'moved', label: 'the clock hands moved' },
    ],
    paint: paintLibrary,
  },
];
