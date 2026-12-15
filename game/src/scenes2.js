// Plates 5-8 of the atlas.
import * as P from './paint.js';
const has = (d, id) => d.has(id);

function fish(c, x, y, s, body, fin, flip = 1) {
  P.ellipse(c, x, y, 26 * s, 14 * s, body);
  P.poly(c, [[x - 22 * s * flip, y], [x - 40 * s * flip, y - 14 * s], [x - 40 * s * flip, y + 14 * s]], fin);
  P.poly(c, [[x - 2 * s, y - 12 * s], [x + 10 * s, y - 22 * s], [x + 14 * s, y - 10 * s]], fin);
  P.disc(c, x + 15 * s * flip, y - 3 * s, 3.4 * s, '#1d2a3a');
  P.disc(c, x + 16.5 * s * flip, y - 4.5 * s, 1.3 * s, '#ffffff');
}
function paintReef(c, d, rng) {
  P.sky(c, '#7fd4e8', '#2e9db8', '#14607e');
  for (let i = 0; i < 6; i++) {
    P.poly(c, [[40 + i * 96, 0], [76 + i * 96, 0], [130 + i * 96, 441], [70 + i * 96, 441]], 'rgba(255,255,240,.07)');
  }
  for (let i = 0; i < 46; i++) {
    P.ring(c, rng() * P.W, rng() * P.H, rng() * 4 + 1.6, 'rgba(255,255,255,.5)', 1.6);
  }
  // sandy floor + rocks
  P.poly(c, [[0, 396], [180, 372], [400, 392], [588, 376], [588, 441], [0, 441]], '#e8d9a8');
  P.ellipse(c, 70, 402, 66, 30, '#7d8b96'); P.ellipse(c, 520, 406, 78, 34, '#7d8b96');
  P.ellipse(c, 300, 420, 90, 26, '#8d9ba6');
  // corals
  const coral = (x, y, s, col) => {
    P.curve(c, [[x, y], [x - 4 * s, y - 34 * s], [x - 16 * s, y - 56 * s]], col, 9 * s);
    P.curve(c, [[x, y], [x + 3 * s, y - 40 * s], [x + 4 * s, y - 68 * s]], col, 9 * s);
    P.curve(c, [[x, y], [x + 14 * s, y - 30 * s], [x + 26 * s, y - 48 * s]], col, 9 * s);
    P.disc(c, x - 16 * s, y - 58 * s, 6 * s, col); P.disc(c, x + 4 * s, y - 70 * s, 6 * s, col);
    P.disc(c, x + 26 * s, y - 50 * s, 6 * s, col);
  };
  coral(64, 410, 1, '#ff8a76');
  coral(516, 416, 1.1, has(d, 'coral-color') ? '#b388e8' : '#f2a7c3');
  coral(150, 428, 0.7, '#ffb26b');
  if (!has(d, 'coral-gone')) coral(438, 430, 0.75, '#ff8a76');
  // seaweed
  const weed = (x, y, s) => {
    for (const dx of [-10, 0, 10]) {
      P.curve(c, [[x + dx * s, y], [x + (dx - 8) * s, y - 40 * s], [x + (dx + 6) * s, y - 78 * s]], '#2e8f6e', 6 * s);
    }
  };
  weed(216, 428, 1); weed(356, 432, 0.85);
  if (has(d, 'weed-added')) weed(96, 434, 0.9);
  // turtle
  const tx = 330, ty = 150;
  P.ellipse(c, tx, ty, 62, 40, '#4d8f57');
  P.ellipse(c, tx, ty - 4, 48, 30, '#6aae6e');
  for (const [dx, dy] of [[-26, -12], [0, -18], [26, -12], [-14, 8], [14, 8]]) {
    P.ring(c, tx + dx, ty + dy, 11, 'rgba(46,90,50,.55)', 3);
  }
  P.disc(c, tx + 72, ty - 8, 17, '#7fb069');
  P.disc(c, tx + 78, ty - 13, 3.2, '#1d2a3a');
  P.ellipse(c, tx - 44, ty + 36, 22, 10, '#7fb069', 0.6);
  P.ellipse(c, tx + 40, ty + 38, 22, 10, '#7fb069', -0.5);
  if (!has(d, 'turtle-spot-gone')) P.disc(c, tx, ty - 18, 9, '#2e6b4f');
  // fish school
  fish(c, 120, 110, 1, '#f2a03c', '#d64533');
  fish(c, 196, 158, 0.8, '#f2d24b', '#e08a3c');
  if (!has(d, 'fish-gone')) fish(c, 96, 206, 0.9, '#5db8d6', '#2e7d96');
  fish(c, 470, 96, 0.95, '#f2a7c3', '#c23b7e', -1);
  fish(c, 512, 168, 0.75, '#f2a03c', '#d64533', -1);
  fish(c, 238, 262, 0.85, has(d, 'fish-color') ? '#b388e8' : '#7fd4c1', '#1f7a72');
  fish(c, 448, 276, 0.8, '#f2d24b', '#e08a3c', -1);
  // clownfish in anemone
  P.ellipse(c, 150, 330, 44, 20, '#b388e8');
  for (let i = 0; i < 9; i++) P.curve(c, [[118 + i * 8, 330], [114 + i * 9, 306], [120 + i * 8, 292]], '#c9a6f2', 5);
  fish(c, 152, 308, has(d, 'clown-bigger') ? 1.15 : 0.72, '#f2762e', '#f7f2df');
  P.rect(c, 146, 292, 9, 32, '#f7f2df');
  // starfish + shells + treasure chest
  P.star(c, 262, 412, has(d, 'starfish-bigger') ? 26 : 17, '#f2762e');
  P.disc(c, 262, 412, 4, '#c25a1e');
  if (!has(d, 'shell-gone')) {
    P.poly(c, [[356, 424], [380, 424], [368, 402]], '#f2c9d8');
    P.line(c, 368, 402, 360, 424, '#d69ab2', 2.4); P.line(c, 368, 402, 376, 424, '#d69ab2', 2.4);
  }
  if (has(d, 'chest-added')) {
    P.rrect(c, 462, 384, 56, 36, 5, '#7a4a2b');
    P.rrect(c, 462, 372, 56, 18, 8, '#8a5a35');
    P.rect(c, 484, 372, 12, 48, '#e0aa3e');
    P.disc(c, 490, 398, 7, '#ffd66e');
  }
  // jellyfish
  if (!has(d, 'jelly-gone')) {
    const jx = 528, jy = 250;
    P.ellipse(c, jx, jy, 26, 20, 'rgba(242,167,195,.85)');
    for (let i = 0; i < 5; i++) {
      P.curve(c, [[jx - 18 + i * 9, jy + 14], [jx - 24 + i * 10, jy + 40], [jx - 16 + i * 9, jy + 62]], 'rgba(242,167,195,.75)', 4);
    }
    P.disc(c, jx - 8, jy - 4, 3, '#8e3b5e');
    P.disc(c, jx + 8, jy - 4, 3, '#8e3b5e');
  }
  P.vignette(c);
}

function paintCity(c, d, rng) {
  P.sky(c, '#2c3e63', '#5d5a8e', '#c97b63');
  for (let i = 0; i < 50; i++) P.disc(c, rng() * P.W, rng() * 150, rng() * 1.6 + 0.6, 'rgba(255,246,216,.8)');
  P.crescentMoon(c, 72, 64, 26, '#33456e');
  if (!has(d, 'city-cloud-gone')) P.cloud(c, 452, 58, 0.85, 'rgba(196,170,196,.92)');
  P.cloud(c, 250, 42, 0.55, 'rgba(70,72,110,.85)');
  // far skyline
  const far = [[0, 150, 70], [66, 110, 64], [128, 168, 58], [184, 96, 70], [252, 140, 62], [312, 104, 66], [376, 156, 58], [432, 118, 70], [500, 146, 88]];
  for (const [x, top, w] of far) {
    P.rect(c, x, top, w, 330 - top, '#3c4468');
    for (let wy = top + 14; wy < 318; wy += 24) {
      for (let wx = x + 9; wx < x + w - 12; wx += 20) {
        if (rng() > 0.45) P.rect(c, wx, wy, 10, 13, rng() > 0.3 ? '#ffd97a' : '#8fa3c8');
      }
    }
  }
  // near rooftops
  P.rect(c, 0, 330, P.W, 111, '#4a3a4e');
  P.rect(c, 0, 330, P.W, 10, '#5d4a5e');
  // water tower
  const wx = 118;
  P.line(c, wx - 34, 330, wx - 22, 252, '#2c2438', 7);
  P.line(c, wx + 34, 330, wx + 22, 252, '#2c2438', 7);
  P.line(c, wx - 30, 300, wx + 30, 282, '#2c2438', 5);
  P.rrect(c, wx - 42, 196, 84, 60, 10, has(d, 'tower-color') ? '#1f7a72' : '#8a5a45');
  P.poly(c, [[wx - 48, 198], [wx + 48, 198], [wx, 162]], '#5d4028');
  P.line(c, wx - 42, 222, wx + 42, 222, 'rgba(0,0,0,.25)', 4);
  P.line(c, wx - 42, 240, wx + 42, 240, 'rgba(0,0,0,.25)', 4);
  if (!has(d, 'tower-star-gone')) P.star(c, wx, 229, 13, '#ffd66e');
  // rooftop shed + door
  P.rect(c, 236, 262, 104, 68, '#6e4a5e');
  P.poly(c, [[230, 262], [346, 262], [288, 228]], '#4a3444');
  P.rrect(c, 272, 286, 32, 44, 4, has(d, 'shed-door') ? '#e0aa3e' : '#33414f');
  P.windowLit(c, 248, 282, 18, 18, true);
  // antenna + dish
  P.line(c, 420, 330, 420, 216, '#2c2438', 5);
  for (let i = 0; i < 4; i++) P.line(c, 420 - 26 + i * 5, 238 + i * 20, 420 + 26 - i * 5, 238 + i * 20, '#2c2438', 3.4);
  if (!has(d, 'antenna-light-gone')) { P.disc(c, 420, 210, 12, 'rgba(255,90,80,.35)'); P.disc(c, 420, 210, 5.5, '#ff5a50'); }
  P.ellipse(c, 486, 300, 30, 30, '#9fb4c8');
  P.ellipse(c, 480, 294, 22, 22, '#c4d4e4');
  P.line(c, 486, 300, 506, 278, '#5d6b7a', 4);
  P.disc(c, 508, 276, 5, '#33414f');
  P.line(c, 486, 326, 486, 330, '#2c2438', 8);
  // string lights across roof
  const pts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    pts.push([352 + 220 * t, 262 + Math.sin(t * Math.PI) * 30]);
  }
  P.curve(c, pts, 'rgba(20,24,40,.9)', 2.4);
  const cols = ['#ffd66e', '#ff8a76', '#7fd4c1'];
  for (let i = 1; i < 10; i++) {
    if (has(d, 'roof-bulb-gone') && i === 5) continue;
    const [lx, ly] = pts[i * 2];
    P.disc(c, lx, ly + 7, 11, 'rgba(255,214,110,.34)');
    P.disc(c, lx, ly + 7, 5.6, cols[i % 3]);
  }
  // planters, cat, pigeons, laundry
  const planter = (x, flowerCol) => {
    P.rrect(c, x, 398, 54, 26, 5, '#8a5a45');
    for (let i = 0; i < 4; i++) P.flower(c, x + 10 + i * 13, 402, 0.85, flowerCol);
  };
  planter(36, '#f2a7c3');
  planter(498, has(d, 'planter-flowers') ? '#7fd4c1' : '#ffd66e');
  if (!has(d, 'roof-cat-gone')) P.cat(c, 196, 402, 0.95, '#e8e2d4');
  const pigeon = (x, y, flip) => {
    P.ellipse(c, x, y, 17, 12, '#8fa3b5');
    P.disc(c, x + 15 * flip, y - 10, 8, '#6e8299');
    P.poly(c, [[x + 22 * flip, y - 10], [x + 30 * flip, y - 7], [x + 22 * flip, y - 5]], '#e08a3c');
    P.poly(c, [[x - 15 * flip, y], [x - 30 * flip, y - 8], [x - 28 * flip, y + 6]], '#6e8299');
    P.disc(c, x + 17 * flip, y - 12, 2, '#1d2a3a');
  };
  pigeon(372, 404, 1);
  if (!has(d, 'pigeon-gone')) pigeon(424, 410, -1);
  // laundry line
  P.line(c, 160, 238, 236, 252, 'rgba(240,240,240,.7)', 2.4);
  P.rrect(c, 172, 243, 24, 30, 3, '#f4ead3');
  if (!has(d, 'shirt-gone')) {
    P.poly(c, [[206, 248], [228, 251], [232, 264], [224, 266], [224, 284], [208, 282], [208, 264], [200, 262]], '#7fb8d6');
  }
  // chimney with smoke
  P.rect(c, 36, 272, 30, 58, '#7a4a4a');
  P.rect(c, 32, 264, 38, 12, '#5d3636');
  if (has(d, 'city-smoke')) {
    P.cloud(c, 58, 238, 0.4, 'rgba(230,230,240,.85)');
    P.cloud(c, 84, 212, 0.55, 'rgba(230,230,240,.65)');
  }
  P.vignette(c);
}

function paintFarm(c, d, rng) {
  P.sky(c, '#8ec9e8', '#cdeef2', '#fdf3d0');
  P.sun(c, 512, 70, 30, has(d, 'farm-sun-face'));
  P.cloud(c, 140, 60, 0.85); P.cloud(c, 330, 44, 0.6);
  if (!has(d, 'farm-cloud-gone')) P.cloud(c, 452, 118, 0.5);
  P.bird(c, 236, 96, 0.9); P.bird(c, 292, 76, 0.7);
  // rolling fields
  P.poly(c, [[0, 258], [200, 226], [420, 254], [588, 238], [588, 441], [0, 441]], '#8fbf6a');
  P.poly(c, [[0, 330], [240, 300], [588, 326], [588, 441], [0, 441]], '#74a854');
  for (let i = 0; i < 8; i++) {
    P.curve(c, [[-10, 352 + i * 13], [200, 326 + i * 13], [598, 348 + i * 13]], 'rgba(70,120,50,.35)', 3);
  }
  // barn
  const bx = 66, by = 338;
  P.rect(c, bx, by - 104, 150, 104, '#b23a2e');
  P.poly(c, [[bx - 12, by - 104], [bx + 162, by - 104], [bx + 118, by - 150], [bx + 32, by - 150]], '#7a4a3a');
  P.rect(c, bx + 48, by - 74, 54, 74, '#8f2f24');
  P.line(c, bx + 48, by - 74, bx + 102, by, '#f4ead3', 5);
  P.line(c, bx + 102, by - 74, bx + 48, by, '#f4ead3', 5);
  P.rect(c, bx + 58, by - 128, 34, 30, '#f4ead3');
  P.line(c, bx + 75, by - 128, bx + 75, by - 98, '#8f2f24', 4);
  if (!has(d, 'barn-star-gone')) P.star(c, bx + 75, by - 113, 10, '#e0aa3e');
  P.windowLit(c, bx + 14, by - 84, 20, 20, false);
  P.windowLit(c, bx + 116, by - 84, 20, 20, has(d, 'barn-window-lit'));
  // silo
  P.rrect(c, 232, 196, 44, 142, 8, '#c4ccd4');
  P.ellipse(c, 254, 198, 24, 16, '#9fb0bc');
  for (let y = 226; y < 330; y += 26) P.line(c, 232, y, 276, y, '#9fb0bc', 3);
  // windmill
  const wx = 486, wy = 300;
  P.poly(c, [[wx - 30, wy + 40], [wx + 30, wy + 40], [wx + 12, wy - 74], [wx - 12, wy - 74]], '#a8763e');
  P.line(c, wx, wy - 74, wx, wy - 92, '#6b4632', 6);
  const blades = has(d, 'windmill-blades') ? 3 : 4;
  for (let i = 0; i < blades; i++) {
    const a = (i / blades) * Math.PI * 2 + 0.5;
    const ex = wx + Math.cos(a) * 52, ey = wy - 92 + Math.sin(a) * 52;
    P.poly(c, [[wx, wy - 92], [ex, ey], [ex + Math.cos(a + 1.2) * 16, ey + Math.sin(a + 1.2) * 16]], '#f4ead3');
    P.line(c, wx, wy - 92, ex, ey, '#8a653c', 4);
  }
  P.disc(c, wx, wy - 92, 8, '#6b4632');
  // fence + cow + pig + chickens
  P.fence(c, 300, 386, 7, 1);
  const cowX = 368, cowY = 356;
  P.ellipse(c, cowX, cowY, 52, 32, '#f7f2df');
  if (!has(d, 'cow-spot-gone')) { P.ellipse(c, cowX - 18, cowY - 8, 20, 14, '#3a3f4a'); P.ellipse(c, cowX + 22, cowY + 10, 15, 11, '#3a3f4a'); }
  else P.ellipse(c, cowX + 22, cowY + 10, 15, 11, '#3a3f4a');
  P.rrect(c, cowX + 44, cowY - 34, 34, 40, 12, '#f7f2df');
  P.ellipse(c, cowX + 61, cowY + 2, 16, 11, '#f2b8c6');
  P.disc(c, cowX + 55, cowY + 2, 2.6, '#a85a6e'); P.disc(c, cowX + 67, cowY + 2, 2.6, '#a85a6e');
  P.disc(c, cowX + 54, cowY - 22, 3.4, '#1d2a3a'); P.disc(c, cowX + 70, cowY - 22, 3.4, '#1d2a3a');
  P.ellipse(c, cowX + 40, cowY - 30, 10, 6, '#f2b8c6', -0.5);
  P.ellipse(c, cowX + 82, cowY - 30, 10, 6, '#f2b8c6', 0.5);
  for (const dx of [-36, -14, 24, 42]) P.rect(c, cowX + dx - 6, cowY + 24, 12, 34, '#f7f2df');
  P.curve(c, [[cowX - 52, cowY - 14], [cowX - 64, cowY + 16], [cowX - 58, cowY + 40]], '#e8dcc0', 6);
  // pig
  const px = 150, py = 398;
  P.ellipse(c, px, py, 36, 23, '#f2a7b8');
  P.disc(c, px + 36, py - 6, 17, '#f2a7b8');
  P.ellipse(c, px + 48, py - 2, 9, 7, '#e88aa0');
  P.disc(c, px + 34, py - 14, 2.8, '#1d2a3a');
  P.poly(c, [[px + 24, py - 20], [px + 30, py - 32], [px + 38, py - 20]], '#e88aa0');
  for (const dx of [-22, 16]) P.rect(c, px + dx - 5, py + 16, 10, 18, '#e88aa0');
  if (!has(d, 'pig-tail-gone')) {
    c.strokeStyle = '#e88aa0'; c.lineWidth = 4;
    c.beginPath(); c.arc(px - 42, py - 10, 8, 0, Math.PI * 1.6); c.stroke();
  }
  const chicken = (x, y, s) => {
    P.ellipse(c, x, y, 16 * s, 12 * s, '#ffffff');
    P.disc(c, x + 14 * s, y - 12 * s, 8 * s, '#ffffff');
    P.disc(c, x + 12 * s, y - 20 * s, 4.5 * s, '#d64533');
    P.poly(c, [[x + 21 * s, y - 12 * s], [x + 29 * s, y - 9 * s], [x + 21 * s, y - 6 * s]], '#e08a3c');
    P.disc(c, x + 16 * s, y - 13 * s, 2 * s, '#1d2a3a');
    P.line(c, x - 4 * s, y + 11 * s, x - 4 * s, y + 19 * s, '#e08a3c', 2.6);
    P.line(c, x + 6 * s, y + 11 * s, x + 6 * s, y + 19 * s, '#e08a3c', 2.6);
  };
  chicken(262, 414, 1);
  if (!has(d, 'chicken-gone')) chicken(308, 424, 0.85);
  chicken(520, 418, 0.95);
  // sunflowers + hay bale + tree
  const sunflower = (x, y, s) => {
    P.line(c, x, y, x, y - 58 * s, '#3f7d4a', 5 * s);
    P.ellipse(c, x - 13 * s, y - 30 * s, 13 * s, 6 * s, '#4d8f57', -0.6);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      P.ellipse(c, x + Math.cos(a) * 15 * s, y - 66 * s + Math.sin(a) * 15 * s, 9 * s, 5 * s, '#f2c94b', a);
    }
    P.disc(c, x, y - 66 * s, 12 * s, '#7a4a2b');
  };
  sunflower(548, 396, 1);
  if (!has(d, 'sunflower-gone')) sunflower(36, 420, 0.9);
  P.disc(c, 452, 402, 26, '#e8c96a');
  P.ring(c, 452, 402, 17, '#c9a83e', 3.4); P.ring(c, 452, 402, 8, '#c9a83e', 3);
  P.roundTree(c, 330, 320, 0.78, '#5d9e4f', has(d, 'apples-added') ? '#d64533' : null);
  for (let i = 0; i < 26; i++) P.flower(c, 20 + rng() * 548, 398 + rng() * 36, 0.7, ['#f2a7c3', '#ffffff', '#ffd66e'][i % 3]);
  P.vignette(c);
}

function paintPark(c, d, rng) {
  P.sky(c, '#f6c98b', '#f9dfae', '#fdf0d0');
  P.sun(c, 82, 76, 30, false);
  P.cloud(c, 280, 56, 0.75, 'rgba(255,244,224,.95)');
  if (!has(d, 'park-cloud-gone')) P.cloud(c, 486, 84, 0.6, 'rgba(255,244,224,.9)');
  // distant tree line
  for (let i = 0; i < 9; i++) {
    const tx = 30 + i * 68;
    P.disc(c, tx, 238 + (i % 3) * 8, 44, ['#c96a3c', '#d98a3c', '#b5533c'][i % 3]);
  }
  P.rect(c, 0, 262, P.W, 179, '#a8763e');
  P.rect(c, 0, 262, P.W, 179, 'rgba(190,120,50,.45)');
  for (let i = 0; i < 90; i++) {
    P.ellipse(c, rng() * P.W, 272 + rng() * 162, 7, 3.4, ['#d98a3c', '#c96a3c', '#e0aa3e', '#b5533c'][i % 4], rng() * 3);
  }
  // pond
  P.ellipse(c, 430, 392, 138, 38, '#7fb8c9');
  P.ellipse(c, 430, 388, 124, 31, '#9fd0dd');
  P.waves(c, 394, 'rgba(255,255,255,.6)', 4, 44, 330, 530);
  const duck = (x, y, s, flip, headCol) => {
    P.ellipse(c, x, y, 24 * s, 14 * s, '#f7f2df');
    P.disc(c, x + 20 * s * flip, y - 14 * s, 11 * s, headCol);
    P.poly(c, [[x + 29 * s * flip, y - 14 * s], [x + 42 * s * flip, y - 10 * s], [x + 29 * s * flip, y - 7 * s]], '#e08a3c');
    P.disc(c, x + 22 * s * flip, y - 16 * s, 2.4 * s, '#1d2a3a');
    P.ellipse(c, x - 4 * s, y - 3 * s, 14 * s, 8 * s, '#e8dcc0', -0.2 * flip);
  };
  duck(386, 390, 1, 1, has(d, 'duck-head') ? '#8a5a35' : '#2e7d5b');
  if (!has(d, 'duckling-gone')) duck(440, 404, 0.55, 1, '#f2d24b');
  duck(496, 382, 0.85, -1, '#2e7d5b');
  // big autumn trees
  const autumnTree = (x, y, s, cols, apples) => {
    P.rect(c, x - 7 * s, y - 92 * s, 14 * s, 94 * s, '#6b4632');
    P.line(c, x, y - 74 * s, x - 42 * s, y - 122 * s, '#6b4632', 9 * s);
    P.line(c, x, y - 82 * s, x + 44 * s, y - 130 * s, '#6b4632', 9 * s);
    P.disc(c, x, y - 152 * s, 58 * s, cols[0]);
    P.disc(c, x - 50 * s, y - 118 * s, 40 * s, cols[1]);
    P.disc(c, x + 50 * s, y - 118 * s, 40 * s, cols[2]);
    P.disc(c, x - 18 * s, y - 176 * s, 26 * s, 'rgba(255,255,255,.15)');
    if (apples) for (const [dx, dy] of [[-34, -140], [16, -168], [44, -112], [-8, -118], [-52, -104], [30, -146]]) {
      P.disc(c, x + dx * s, y + dy * s, 8.5 * s, '#c23b4e');
      P.disc(c, x + dx * s - 2.5 * s, y + dy * s - 2.5 * s, 2.6 * s, '#f2a7b8');
    }
  };
  autumnTree(110, 372, 1, ['#d97b3c', '#c96a3c', '#e09a3c'], false);
  autumnTree(300, 356, 0.82, ['#c9553c', '#d97b3c', '#b5533c'], has(d, 'park-apples'));
  // bench + person reading
  const bx = 168, by = 404;
  for (let i = 0; i < 3; i++) P.rrect(c, bx - 62, by - 52 + i * 13, 124, 9, 4, '#7a4a2b');
  P.rrect(c, bx - 62, by - 12, 124, 10, 4, '#8a5a35');
  P.rect(c, bx - 56, by - 2, 9, 26, '#33414f'); P.rect(c, bx + 47, by - 2, 9, 26, '#33414f');
  const px = bx + 22;
  P.disc(c, px, by - 66, 13, '#e8b98d');
  P.ellipse(c, px, by - 76, 15, 9, '#5d4028');
  P.poly(c, [[px - 15, by - 12], [px + 15, by - 12], [px + 12, by - 52], [px - 12, by - 52]], has(d, 'coat-color') ? '#1f7a72' : '#c23b4e');
  P.poly(c, [[px - 22, by - 38], [px, by - 44], [px, by - 24], [px - 22, by - 18]], '#f7f2df');
  P.poly(c, [[px, by - 44], [px + 22, by - 38], [px + 22, by - 18], [px, by - 24]], '#efe3c2');
  if (!has(d, 'bench-cat-gone')) P.cat(c, bx - 36, by - 24, 0.72, '#3a3f4a');
  // kite
  if (!has(d, 'kite-gone')) {
    const kx = 452, ky = 128;
    P.poly(c, [[kx, ky - 36], [kx + 26, ky], [kx, ky + 44], [kx - 26, ky]], '#d64533');
    P.poly(c, [[kx, ky - 36], [kx + 26, ky], [kx, ky]], '#f2d24b');
    P.poly(c, [[kx, ky], [kx - 26, ky], [kx, ky + 44]], '#1f7a72');
    P.curve(c, [[kx, ky + 44], [kx - 18, ky + 84], [kx + 8, ky + 122], [kx - 30, ky + 168]], 'rgba(60,50,40,.8)', 2.4);
    for (let i = 0; i < 4; i++) P.poly(c, [[kx - 12 + (i % 2) * 16, ky + 66 + i * 30], [kx + 2 + (i % 2) * 16, ky + 72 + i * 30], [kx - 12 + (i % 2) * 16, ky + 80 + i * 30]], ['#f2a7c3', '#7fd4c1'][i % 2]);
  }
  // lamp + path + squirrel + mushrooms
  P.lampPost(c, 44, 428, 0.95, has(d, 'park-lamp-lit'));
  P.poly(c, [[210, 441], [300, 441], [282, 366], [238, 366]], '#d9c39a');
  const sq = (x, y) => {
    P.ellipse(c, x, y, 17, 12, '#b57a45');
    P.disc(c, x + 16, y - 12, 9, '#b57a45');
    P.poly(c, [[x + 11, y - 19], [x + 14, y - 29], [x + 18, y - 19]], '#b57a45');
    P.curve(c, [[x - 15, y], [x - 32, y - 26], [x - 20, y - 44]], '#a86b3c', 11);
    P.disc(c, x + 19, y - 13, 2.2, '#1d2a3a');
    P.disc(c, x + 24, y + 2, 6, '#8a5a35');
  };
  if (!has(d, 'squirrel-gone')) sq(356, 340);
  const mushroom = (x, y, s) => {
    P.rrect(c, x - 5 * s, y - 16 * s, 10 * s, 16 * s, 4 * s, '#f7f2df');
    P.ellipse(c, x, y - 16 * s, 17 * s, 11 * s, '#c23b4e');
    P.disc(c, x - 7 * s, y - 20 * s, 3 * s, '#ffffff'); P.disc(c, x + 6 * s, y - 17 * s, 2.4 * s, '#ffffff');
  };
  mushroom(84, 428, 1);
  if (has(d, 'mushroom-added')) mushroom(128, 434, 0.8);
  P.vignette(c);
}

export const SCENES_2 = [
  {
    id: 'reef', name: 'Coral Reef', sub: 'a turtle, a clownfish & bubbles', par: 100,
    diffs: [
      { id: 'coral-color', x: 516, y: 362, r: 48, kind: 'repainted', label: 'the tall coral turned purple' },
      { id: 'coral-gone', x: 438, y: 392, r: 40, kind: 'missing', label: 'a coral branch vanished' },
      { id: 'weed-added', x: 96, y: 396, r: 42, kind: 'added', label: 'extra seaweed sprouted' },
      { id: 'turtle-spot-gone', x: 330, y: 132, r: 34, kind: 'missing', label: 'a spot left the turtle shell' },
      { id: 'fish-gone', x: 96, y: 206, r: 40, kind: 'missing', label: 'the blue fish swam away' },
      { id: 'fish-color', x: 238, y: 262, r: 40, kind: 'repainted', label: 'a fish changed colour' },
      { id: 'clown-bigger', x: 152, y: 308, r: 42, kind: 'resized', label: 'the clownfish grew' },
      { id: 'starfish-bigger', x: 262, y: 412, r: 38, kind: 'resized', label: 'the starfish grew' },
      { id: 'shell-gone', x: 368, y: 414, r: 32, kind: 'missing', label: 'the pink shell is gone' },
      { id: 'chest-added', x: 490, y: 398, r: 44, kind: 'added', label: 'a treasure chest appeared' },
      { id: 'jelly-gone', x: 528, y: 272, r: 46, kind: 'missing', label: 'the jellyfish drifted away' },
    ],
    paint: paintReef,
  },
  {
    id: 'city', name: 'City Rooftops', sub: 'water towers, pigeons & laundry', par: 105,
    diffs: [
      { id: 'city-cloud-gone', x: 452, y: 58, r: 44, kind: 'missing', label: 'a dusk cloud vanished' },
      { id: 'tower-color', x: 86, y: 208, r: 38, kind: 'repainted', label: 'the water tower was repainted' },
      { id: 'tower-star-gone', x: 118, y: 229, r: 30, kind: 'missing', label: 'the tower star is gone' },
      { id: 'shed-door', x: 288, y: 308, r: 36, kind: 'repainted', label: 'the shed door turned gold' },
      { id: 'antenna-light-gone', x: 420, y: 210, r: 30, kind: 'missing', label: 'the antenna light went out' },
      { id: 'roof-bulb-gone', x: 462, y: 298, r: 32, kind: 'missing', label: 'a rooftop bulb went out' },
      { id: 'planter-flowers', x: 525, y: 388, r: 40, kind: 'repainted', label: 'the planter flowers changed colour' },
      { id: 'roof-cat-gone', x: 196, y: 398, r: 40, kind: 'missing', label: 'the rooftop cat slipped away' },
      { id: 'pigeon-gone', x: 424, y: 404, r: 38, kind: 'missing', label: 'a pigeon flew off' },
      { id: 'shirt-gone', x: 216, y: 266, r: 34, kind: 'missing', label: 'a shirt left the laundry line' },
      { id: 'city-smoke', x: 66, y: 228, r: 44, kind: 'added', label: 'smoke rose from the chimney' },
    ],
    paint: paintCity,
  },
  {
    id: 'farm', name: 'Farm Morning', sub: 'a cow, a pig & sunflowers', par: 100,
    diffs: [
      { id: 'farm-sun-face', x: 512, y: 70, r: 42, kind: 'added', label: 'the sun grew a face' },
      { id: 'farm-cloud-gone', x: 452, y: 118, r: 40, kind: 'missing', label: 'a cloud wandered off' },
      { id: 'barn-star-gone', x: 141, y: 225, r: 32, kind: 'missing', label: 'the barn star is gone' },
      { id: 'barn-window-lit', x: 192, y: 264, r: 30, kind: 'pattern', label: 'a barn window lit up' },
      { id: 'windmill-blades', x: 486, y: 208, r: 56, kind: 'pattern', label: 'the windmill lost a blade' },
      { id: 'cow-spot-gone', x: 350, y: 348, r: 40, kind: 'missing', label: 'a cow spot vanished' },
      { id: 'pig-tail-gone', x: 108, y: 388, r: 32, kind: 'missing', label: 'the pig lost its curly tail' },
      { id: 'chicken-gone', x: 308, y: 420, r: 36, kind: 'missing', label: 'a chicken wandered off' },
      { id: 'sunflower-gone', x: 36, y: 362, r: 42, kind: 'missing', label: 'a sunflower is missing' },
      { id: 'apples-added', x: 330, y: 240, r: 52, kind: 'added', label: 'apples appeared on the tree' },
    ],
    paint: paintFarm,
  },
  {
    id: 'park', name: 'Autumn Park', sub: 'ducks, a kite & falling leaves', par: 100,
    diffs: [
      { id: 'park-cloud-gone', x: 486, y: 84, r: 42, kind: 'missing', label: 'a cloud drifted away' },
      { id: 'duck-head', x: 406, y: 376, r: 34, kind: 'repainted', label: "the duck's head turned brown" },
      { id: 'duckling-gone', x: 440, y: 402, r: 34, kind: 'missing', label: 'the duckling paddled away' },
      { id: 'park-apples', x: 300, y: 232, r: 54, kind: 'added', label: 'apples appeared in the tree' },
      { id: 'coat-color', x: 190, y: 372, r: 40, kind: 'repainted', label: "the reader's coat changed colour" },
      { id: 'bench-cat-gone', x: 132, y: 382, r: 36, kind: 'missing', label: 'the bench cat slipped away' },
      { id: 'kite-gone', x: 452, y: 128, r: 48, kind: 'missing', label: 'the kite flew away' },
      { id: 'park-lamp-lit', x: 44, y: 330, r: 42, kind: 'pattern', label: 'the park lamp lit up' },
      { id: 'squirrel-gone', x: 348, y: 326, r: 42, kind: 'missing', label: 'the squirrel scampered off' },
      { id: 'mushroom-added', x: 128, y: 422, r: 34, kind: 'added', label: 'an extra mushroom sprouted' },
    ],
    paint: paintPark,
  },
];
