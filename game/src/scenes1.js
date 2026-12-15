// Plates 1-4 of the atlas. Each paint() draws the original when `d` is empty
// and the double when `d` holds the planted difference ids.
import * as P from './paint.js';
const has = (d, id) => d.has(id);

function paintHarbor(c, d, rng) {
  P.sky(c, '#7fb2d9', '#f6c98b', '#f9e3b8');
  P.sun(c, 478, 80, 34, has(d, 'sun-face'));
  P.cloud(c, 150, 62, 0.9, 'rgba(255,244,224,.95)');
  if (!has(d, 'cloud-gone')) P.cloud(c, 322, 48, 0.62, 'rgba(255,244,224,.9)');
  P.cloud(c, 540, 150, 0.55, 'rgba(255,240,218,.85)');
  P.bird(c, 96, 118, 1); P.bird(c, 196, 92, 0.8);
  if (!has(d, 'gull-gone')) P.bird(c, 262, 128, 1.05);
  P.bird(c, 392, 66, 0.7);
  // distant headland + sea
  P.poly(c, [[0, 268], [150, 226], [300, 262], [588, 244], [588, 300], [0, 300]], '#7d9b8a');
  P.rect(c, 0, 292, P.W, 149, '#2e7d96');
  P.rect(c, 0, 292, P.W, 10, '#57a7bd');
  P.waves(c, 326, 'rgba(255,255,255,.5)');
  P.waves(c, 362, 'rgba(255,255,255,.35)', 5, 58, 20);
  // sun glitter path
  for (let i = 0; i < 26; i++) {
    const gx = 440 + rng() * 90, gy = 300 + rng() * 78;
    P.line(c, gx, gy, gx + 12 + rng() * 16, gy, 'rgba(255,214,110,.55)', 3);
  }
  // lighthouse on rocks
  P.poly(c, [[28, 330], [150, 330], [128, 292], [52, 292]], '#5d6b74');
  P.poly(c, [[66, 296], [112, 296], [104, 168], [74, 168]], '#f4ead3');
  const stripe = has(d, 'lighthouse-stripes') ? '#1f7a72' : '#d64533';
  P.poly(c, [[71, 262], [107, 262], [105, 232], [73, 232]], stripe);
  P.poly(c, [[75, 206], [103, 206], [102, 182], [76, 182]], stripe);
  P.rect(c, 70, 150, 38, 20, '#33414f');
  P.disc(c, 89, 160, 8, '#ffe9a8');
  P.poly(c, [[64, 150], [114, 150], [89, 128]], '#33414f');
  P.rrect(c, 82, 268, 14, 26, 5, '#7a4a2b');
  // cottages on the shore
  P.house(c, 168, 318, 92, 66, '#f2e2c4', '#b5533c', has(d, 'cottage-door') ? '#1f7a72' : '#7a4a2b');
  P.house(c, 282, 312, 74, 54, '#e8d7ee', '#5d6b9e');
  if (has(d, 'chimney-smoke')) {
    P.cloud(c, 330, 196, 0.42, 'rgba(255,255,255,.85)');
    P.cloud(c, 352, 172, 0.55, 'rgba(255,255,255,.7)');
  }
  P.rect(c, 318, 222, 14, 26, '#8a6a5a');
  // fishing boat
  const bx = 392, by = 356;
  P.poly(c, [[bx - 58, by], [bx + 62, by], [bx + 40, by + 30], [bx - 36, by + 30]], '#8a4b32');
  P.rect(c, bx - 58, by - 8, 120, 10, '#a85f3f');
  P.line(c, bx + 2, by - 6, bx + 2, by - 118, '#6b4632', 5);
  if (has(d, 'sail-pattern')) {
    P.poly(c, [[bx + 8, by - 114], [bx + 8, by - 14], [bx + 56, by - 14]], '#f7f2df');
    for (let i = 0; i < 4; i++) P.line(c, bx + 10, by - 96 + i * 22, bx + 50 - i * 9, by - 96 + i * 22, '#d64533', 6);
  } else {
    P.poly(c, [[bx + 8, by - 114], [bx + 8, by - 14], [bx + 56, by - 14]], '#f7f2df');
    P.disc(c, bx + 26, by - 52, 11, '#e0aa3e');
  }
  P.poly(c, [[bx - 4, by - 108], [bx - 4, by - 16], [bx - 40, by - 16]], '#efe3c2');
  if (!has(d, 'flag-gone')) P.poly(c, [[bx + 2, by - 118], [bx + 30, by - 110], [bx + 2, by - 100]], '#d64533');
  // small rowboat
  P.poly(c, [[196, 384], [268, 384], [250, 404], [212, 404]], '#1f7a72');
  P.line(c, 232, 382, 262, 356, '#6b4632', 4);
  // buoy (moved in the double)
  const buoyX = has(d, 'buoy-moved') ? 322 : 286;
  P.poly(c, [[buoyX - 13, 416], [buoyX + 13, 416], [buoyX + 7, 392], [buoyX - 7, 392]], '#d64533');
  P.rect(c, buoyX - 10, 400, 20, 7, '#f4ead3');
  P.disc(c, buoyX, 386, 5, '#ffd66e');
  // dock foreground
  P.rect(c, 0, 408, P.W, 33, '#7d5a3c');
  for (let x = 8; x < P.W; x += 52) P.line(c, x, 408, x, 441, '#66482e', 3);
  P.rect(c, 0, 408, P.W, 5, '#96754f');
  // barrels + crates + cat
  const barrel = (x, y, col) => {
    P.rrect(c, x - 15, y - 38, 30, 38, 7, col);
    P.line(c, x - 15, y - 26, x + 15, y - 26, '#5d4028', 3);
    P.line(c, x - 15, y - 12, x + 15, y - 12, '#5d4028', 3);
  };
  barrel(66, 412, '#9a6b45'); barrel(100, 412, '#8a5f3c');
  if (has(d, 'extra-barrel')) barrel(522, 412, '#9a6b45');
  P.rect(c, 128, 378, 36, 34, '#b0824f');
  P.line(c, 128, 378, 164, 412, '#8a653c', 3); P.line(c, 164, 378, 128, 412, '#8a653c', 3);
  if (!has(d, 'dock-cat-gone')) P.cat(c, 452, 398, 0.85, '#e08a3c');
  P.lampPost(c, 556, 414, 0.8, false);
  P.vignette(c);
}

function paintMarket(c, d, rng) {
  P.sky(c, '#1d2a4a', '#3a3f6e', '#6e4a63');
  for (let i = 0; i < 70; i++) P.disc(c, rng() * P.W, rng() * 190, rng() * 1.8 + 0.6, 'rgba(255,246,216,.85)');
  if (has(d, 'moon-full')) P.moon(c, 502, 66, 30, false);
  else P.crescentMoon(c, 502, 66, 30, '#232f52');
  P.poly(c, [[0, 210], [90, 168], [190, 204], [300, 162], [420, 200], [588, 176], [588, 300], [0, 300]], '#2a3350');
  // string lights
  const stringLights = (x0, y0, x1, y1, sag, skipIdx = -1) => {
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      pts.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag]);
    }
    P.curve(c, pts, 'rgba(20,24,40,.9)', 2.4);
    const cols = ['#ffd66e', '#ff8a76', '#7fd4c1', '#f2a7c3'];
    for (let i = 1; i < 12; i++) {
      if (i === skipIdx) continue;
      const [lx, ly] = pts[i * 2];
      P.disc(c, lx, ly + 7, 9, 'rgba(255,214,110,.28)');
      P.disc(c, lx, ly + 7, 4.6, cols[i % 4]);
    }
  };
  stringLights(6, 96, 300, 70, 44, has(d, 'bulb-gone') ? 6 : -1);
  stringLights(300, 70, 584, 104, 48);
  // ground
  P.rect(c, 0, 352, P.W, 89, '#4a3a4e');
  P.rect(c, 0, 352, P.W, 8, '#5d4a5e');
  for (let i = 0; i < 40; i++) P.ellipse(c, rng() * P.W, 366 + rng() * 66, 16, 4, 'rgba(255,255,255,.05)');
  const stall = (x, awning, goods) => {
    P.rect(c, x, 262, 150, 96, '#6e4a3a');
    P.rect(c, x - 6, 330, 162, 14, '#8a5f45');
    P.line(c, x + 8, 262, x + 8, 358, '#4e3428', 6);
    P.line(c, x + 142, 262, x + 142, 358, '#4e3428', 6);
    for (let i = 0; i < 6; i++) {
      P.poly(c, [[x - 12 + i * 29, 262], [x + 17 + i * 29, 262], [x + 8 + i * 29, 226], [x - 4 + i * 29, 226]],
        i % 2 ? '#f4ead3' : awning);
    }
    goods(x);
  };
  stall(26, '#d64533', (x) => {
    // fruit pyramids
    const fruit = (fx, fy, col) => { P.disc(c, fx, fy, 10, col); P.disc(c, fx + 19, fy, 10, col); P.disc(c, fx + 9, fy - 15, 10, col); };
    fruit(x + 22, 318, '#e08a3c'); fruit(x + 72, 318, '#c23b4e');
    if (!has(d, 'lemons-gone')) fruit(x + 116, 318, '#f2d24b');
    P.rect(c, x + 14, 292, 122, 8, '#8a5f45');
    for (let i = 0; i < 5; i++) P.rrect(c, x + 20 + i * 25, 266, 17, 26, 3, ['#7fb069', '#e0aa3e', '#c23b4e', '#5d8aa8', '#e08a3c'][i]);
  });
  stall(219, has(d, 'awning-color') ? '#1f7a72' : '#5d6b9e', (x) => {
    // lanterns for sale
    const cols = ['#ff8a76', '#ffd66e', '#7fd4c1', '#f2a7c3'];
    for (let i = 0; i < 4; i++) {
      const lx = x + 28 + i * 33;
      P.line(c, lx, 262, lx, 278, '#2c2438', 2.4);
      P.ellipse(c, lx, 296, 14, 18, cols[i]);
      P.line(c, lx - 14, 296, lx + 14, 296, 'rgba(0,0,0,.18)', 2);
    }
    for (let i = 0; i < 6; i++) P.rrect(c, x + 16 + i * 21, 322, 15, 20, 3, cols[i % 4]);
  });
  stall(412, '#7a4a8e', (x) => {
    // bread + cakes
    for (let i = 0; i < 3; i++) P.ellipse(c, x + 34 + i * 42, 316, 19, 12, '#d9a45b');
    P.rect(c, x + 14, 292, 122, 8, '#8a5f45');
    for (let i = 0; i < 3; i++) {
      P.rrect(c, x + 24 + i * 42, 268, 30, 24, 4, ['#f2a7c3', '#f7f2df', '#a86b4a'][i]);
      P.disc(c, x + 39 + i * 42, 264, 5, '#c23b4e');
    }
    if (has(d, 'extra-cake')) { P.rrect(c, x + 108, 322, 30, 20, 4, '#7fd4c1'); P.disc(c, x + 123, 318, 5, '#c23b4e'); }
  });
  // hanging sign
  P.line(c, 294, 150, 294, 178, '#2c2438', 3);
  P.rrect(c, 252, 178, 84, 34, 8, '#f4ead3');
  P.disc(c, 270, 195, 9, has(d, 'sign-star') ? '#d64533' : '#e0aa3e');
  if (has(d, 'sign-star')) P.star(c, 270, 195, 8, '#ffd66e');
  c.fillStyle = '#3c2c3a'; c.font = 'bold 17px Georgia'; c.textAlign = 'center';
  c.fillText('NIGHT', 308, 201);
  // shoppers silhouettes + cat + dog
  const person = (x, y, coat, hat) => {
    P.disc(c, x, y - 52, 11, '#e8b98d');
    if (hat) { P.rect(c, x - 15, y - 64, 30, 6, hat); P.rrect(c, x - 10, y - 78, 20, 16, 4, hat); }
    P.poly(c, [[x - 14, y], [x + 14, y], [x + 10, y - 42], [x - 10, y - 42]], coat);
  };
  person(196, 420, '#1f7a72', has(d, 'hat-gone') ? null : '#e0aa3e');
  person(392, 424, '#c23b4e', '#33414f');
  if (!has(d, 'market-cat-gone')) P.cat(c, 96, 414, 0.8, '#2c2c38');
  // paper lantern pole
  P.line(c, 560, 352, 560, 236, '#2c2438', 5);
  P.ellipse(c, 560, 216, 17, 22, '#ff8a76');
  P.disc(c, 560, 216, 30, 'rgba(255,138,118,.20)');
  if (has(d, 'lantern-green')) { P.ellipse(c, 560, 216, 17, 22, '#7fd4c1'); }
  P.vignette(c);
}

function paintAlpine(c, d, rng) {
  P.sky(c, '#a8cdea', '#dceef7', '#f4f8fb');
  P.sun(c, 84, 72, 28, false);
  P.cloud(c, 300, 58, 0.8); P.cloud(c, 492, 92, 0.65);
  if (!has(d, 'alpine-cloud-gone')) P.cloud(c, 168, 116, 0.5);
  // mountains
  const peak = (x, base, h, w, snowLine) => {
    P.poly(c, [[x - w, base], [x + w, base], [x, base - h]], '#7d93a8');
    P.poly(c, [[x - w * 0.34, base - h * snowLine], [x + w * 0.34, base - h * snowLine], [x, base - h]], '#ffffff');
    P.poly(c, [[x, base - h], [x + w, base], [x + w * 0.2, base]], 'rgba(60,80,100,.25)');
  };
  peak(120, 300, 196, 150, 0.62);
  peak(330, 306, 238, 180, 0.66);
  peak(516, 300, 172, 140, 0.6);
  if (has(d, 'extra-peak-snow')) P.poly(c, [[476, 196], [556, 196], [516, 128]], '#ffffff');
  // frozen lake + snowfield
  P.rect(c, 0, 300, P.W, 141, '#eef5fa');
  P.ellipse(c, 150, 392, 132, 34, '#bcd9ea');
  P.ellipse(c, 150, 392, 132, 34, 'rgba(0,0,0,0)');
  for (let i = 0; i < 7; i++) P.line(c, 52 + rng() * 190, 372 + rng() * 38, 84 + rng() * 190, 372 + rng() * 38, 'rgba(255,255,255,.8)', 2.4);
  if (has(d, 'skater-added')) {
    P.disc(c, 196, 372, 8, '#e8b98d');
    P.line(c, 196, 380, 188, 402, '#c23b4e', 6); P.line(c, 196, 380, 208, 400, '#c23b4e', 6);
    P.line(c, 196, 386, 176, 378, '#c23b4e', 5); P.line(c, 196, 386, 216, 380, '#c23b4e', 5);
  }
  // pines
  P.pine(c, 36, 356, 0.95); P.pine(c, 292, 348, 0.8); P.pine(c, 556, 360, 1.0);
  if (!has(d, 'pine-gone')) P.pine(c, 512, 340, 0.72);
  P.pine(c, 330, 372, 0.62);
  // cabin
  const cx = 386, cy = 392;
  P.rect(c, cx, cy - 84, 118, 84, '#8a5f3c');
  for (let y = cy - 70; y < cy; y += 14) P.line(c, cx, y, cx + 118, y, '#75502f', 3);
  P.poly(c, [[cx - 16, cy - 84], [cx + 134, cy - 84], [cx + 59, cy - 138]], has(d, 'roof-color') ? '#5d6b9e' : '#a33b2e');
  P.poly(c, [[cx - 16, cy - 84], [cx + 134, cy - 84], [cx + 118, cy - 92], [cx, cy - 92]], '#ffffff');
  P.rect(c, cx + 88, cy - 128, 16, 34, '#7a6a5e');
  if (!has(d, 'smoke-gone')) {
    P.cloud(c, cx + 104, cy - 148, 0.34, 'rgba(255,255,255,.9)');
    P.cloud(c, cx + 128, cy - 172, 0.46, 'rgba(255,255,255,.75)');
  }
  P.rrect(c, cx + 46, cy - 58, 28, 58, 5, '#5d4028');
  P.disc(c, cx + 60, cy - 44, 8, '#7fb069');
  P.ring(c, cx + 60, cy - 44, 8, '#4d8f57', 4);
  P.windowLit(c, cx + 14, cy - 66, 22, 22, true);
  P.windowLit(c, cx + 84, cy - 66, 22, 22, !has(d, 'window-dark'));
  // wood pile + sled
  for (let i = 0; i < 4; i++) { P.disc(c, 352 + (i % 2) * 17, 380 - Math.floor(i / 2) * 15, 8, '#c9a06a'); P.ring(c, 352 + (i % 2) * 17, 380 - Math.floor(i / 2) * 15, 4, '#9a6b45', 2); }
  if (!has(d, 'sled-gone')) {
    P.rrect(c, 448, 414, 62, 9, 4, '#c23b4e');
    P.curve(c, [[448, 426], [478, 430], [514, 426], [522, 414]], '#8a653c', 4);
    P.line(c, 458, 423, 458, 428, '#8a653c', 4); P.line(c, 498, 423, 498, 428, '#8a653c', 4);
  }
  // snowman
  const sx = 238, sy = 414;
  P.disc(c, sx, sy - 18, 27, '#ffffff'); P.disc(c, sx, sy - 58, 19, '#ffffff');
  P.disc(c, sx - 6, sy - 62, 2.6, '#2c3e50'); P.disc(c, sx + 6, sy - 62, 2.6, '#2c3e50');
  P.poly(c, [[sx, sy - 59], [sx + (has(d, 'carrot-long') ? 38 : 16), sy - 53], [sx, sy - 48]], '#e08a3c');
  P.rect(c, sx - 16, sy - 84, 32, 6, '#2c3e50');
  P.rrect(c, sx - 11, sy - 104, 22, 22, 3, has(d, 'snowman-hat') ? '#c23b4e' : '#2c3e50');
  P.line(c, sx - 16, sy - 44, sx - 42, sy - 62, '#6b4632', 4);
  P.line(c, sx + 16, sy - 44, sx + 40, sy - 58, '#6b4632', 4);
  P.disc(c, sx, sy - 30, 3.4, '#2c3e50'); P.disc(c, sx, sy - 16, 3.4, '#2c3e50');
  if (!has(d, 'scarf-gone')) { P.rrect(c, sx - 17, sy - 44, 34, 10, 5, '#c23b4e'); P.rrect(c, sx + 8, sy - 36, 10, 24, 4, '#a82f42'); }
  // falling snow
  for (let i = 0; i < 60; i++) P.disc(c, rng() * P.W, rng() * P.H, rng() * 2.4 + 1, 'rgba(255,255,255,.85)');
  P.vignette(c);
}

function paintDesert(c, d, rng) {
  P.sky(c, '#f2b879', '#f7d9a8', '#fbeecb');
  P.sun(c, 96, 84, has(d, 'sun-bigger') ? 46 : 33, false);
  P.cloud(c, 330, 60, 0.7, 'rgba(255,246,226,.9)');
  if (!has(d, 'desert-cloud-gone')) P.cloud(c, 500, 110, 0.55, 'rgba(255,246,226,.85)');
  P.bird(c, 430, 70, 0.9, '#7a4a2b'); P.bird(c, 486, 96, 0.7, '#7a4a2b');
  if (!has(d, 'vulture-gone')) P.bird(c, 250, 92, 1.25, '#5d4028');
  // dunes
  P.poly(c, [[0, 268], [160, 224], [340, 262], [588, 232], [588, 441], [0, 441]], '#e8bd7d');
  P.poly(c, [[0, 330], [200, 292], [420, 330], [588, 306], [588, 441], [0, 441]], '#dfa95e');
  P.curve(c, [[0, 330], [200, 292], [420, 330], [588, 306]], '#c98f45', 3.4);
  for (let i = 0; i < 46; i++) P.disc(c, rng() * P.W, 300 + rng() * 130, 2, 'rgba(160,110,50,.35)');
  // oasis pool
  P.ellipse(c, 168, 392, 118, 30, '#3f9db8');
  P.ellipse(c, 168, 388, 104, 24, '#57b8cf');
  P.waves(c, 392, 'rgba(255,255,255,.65)', 4, 40, 84, 256);
  // palms
  const palm = (x, y, s, lean, coconuts) => {
    P.curve(c, [[x, y], [x + lean * 14 * s, y - 62 * s], [x + lean * 34 * s, y - 116 * s]], '#8a653c', 9 * s);
    const tx = x + lean * 34 * s, ty = y - 116 * s;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.08 + i * 0.14);
      P.curve(c, [[tx, ty], [tx + Math.cos(a) * 44 * s, ty - Math.sin(a) * 30 * s],
        [tx + Math.cos(a) * 66 * s, ty - Math.sin(a) * 30 * s + 26 * s]], '#3f8f57', 6 * s);
    }
    if (coconuts) { P.disc(c, tx - 8 * s, ty + 8 * s, 7 * s, '#6b8f3c'); P.disc(c, tx + 8 * s, ty + 9 * s, 7 * s, '#6b8f3c'); }
  };
  palm(84, 398, 1.05, 1, !has(d, 'coconuts-gone'));
  palm(268, 402, 0.85, -1, true);
  if (!has(d, 'palm-gone')) palm(330, 388, 0.6, 1, false);
  // tent
  const tx = 420, ty = 398;
  P.poly(c, [[tx - 78, ty], [tx + 78, ty], [tx, ty - 96]], has(d, 'tent-color') ? '#1f7a72' : '#b5533c');
  P.poly(c, [[tx - 78, ty], [tx, ty - 96], [tx - 26, ty]], 'rgba(0,0,0,.14)');
  P.poly(c, [[tx - 24, ty], [tx + 24, ty], [tx, ty - 62]], '#3a2a20');
  P.line(c, tx, ty - 96, tx, ty - 122, '#6b4632', 4);
  if (!has(d, 'tent-flag-gone')) P.poly(c, [[tx, ty - 122], [tx + 30, ty - 114], [tx, ty - 104]], '#e0aa3e');
  for (let i = 0; i < 5; i++) P.disc(c, tx - 52 + i * 26, ty - 26 - Math.abs(i - 2) * -6, 4, '#f4ead3');
  // camel resting
  const cx = 128, cy = 322;
  P.ellipse(c, cx, cy, 44, 24, '#c98f55');
  P.disc(c, cx - 14, cy - 24, 17, '#c98f55'); P.disc(c, cx + 16, cy - 24, 17, '#c98f55');
  P.rrect(c, cx - 16, cy - 34, 34, 20, 5, has(d, 'saddle-color') ? '#5d6b9e' : '#c23b4e');
  P.curve(c, [[cx + 40, cy - 8], [cx + 58, cy - 38], [cx + 66, cy - 58]], '#c98f55', 13);
  P.ellipse(c, cx + 74, cy - 62, 15, 10, '#c98f55', 0.4);
  P.disc(c, cx + 70, cy - 66, 2.6, '#3a2a20');
  P.line(c, cx - 30, cy + 20, cx - 34, cy + 44, '#b57f47', 9);
  P.line(c, cx + 28, cy + 20, cx + 34, cy + 44, '#b57f47', 9);
  // cacti + pots + rocks
  const cactus = (x, y, s, flowerOn) => {
    P.rrect(c, x - 10 * s, y - 74 * s, 20 * s, 74 * s, 10 * s, '#3f8f57');
    P.rrect(c, x - 30 * s, y - 52 * s, 13 * s, 30 * s, 6 * s, '#3f8f57');
    P.rrect(c, x + 17 * s, y - 62 * s, 13 * s, 34 * s, 6 * s, '#3f8f57');
    if (flowerOn) P.flower(c, x, y - 66 * s, 0.9 * s, '#f2a7c3');
  };
  cactus(540, 420, 1, has(d, 'cactus-flower'));
  cactus(36, 330, 0.62, false);
  const pot = (x, y, col) => {
    P.poly(c, [[x - 13, y], [x + 13, y], [x + 9, y - 26], [x - 9, y - 26]], col);
    P.rect(c, x - 14, y - 32, 28, 8, col);
  };
  pot(356, 424, '#b5533c'); pot(388, 424, '#a86b4a');
  if (has(d, 'extra-pot')) pot(516, 424, '#1f7a72');
  P.ellipse(c, 478, 352, 26, 13, '#b09a7a'); P.ellipse(c, 60, 300, 20, 10, '#b09a7a');
  P.grassTuft(c, 300, 430, 1.1, '#7a9b4a'); P.grassTuft(c, 44, 436, 1, '#7a9b4a');
  P.vignette(c);
}

export const SCENES_1 = [
  {
    id: 'harbor', name: 'Harbor Dawn', sub: 'gulls, sails & one smug cat', par: 95,
    diffs: [
      { id: 'sun-face', x: 478, y: 80, r: 44, kind: 'added', label: 'the sun grew a face' },
      { id: 'cloud-gone', x: 322, y: 48, r: 40, kind: 'missing', label: 'a cloud drifted away' },
      { id: 'gull-gone', x: 262, y: 128, r: 30, kind: 'missing', label: 'a gull vanished' },
      { id: 'lighthouse-stripes', x: 89, y: 222, r: 42, kind: 'repainted', label: 'lighthouse stripes repainted' },
      { id: 'cottage-door', x: 214, y: 296, r: 34, kind: 'repainted', label: 'the cottage door changed colour' },
      { id: 'chimney-smoke', x: 340, y: 188, r: 40, kind: 'added', label: 'smoke appeared from the chimney' },
      { id: 'sail-pattern', x: 420, y: 304, r: 44, kind: 'pattern', label: 'the sail lost its sun for stripes' },
      { id: 'flag-gone', x: 408, y: 246, r: 30, kind: 'missing', label: 'the mast flag is gone' },
      { id: 'buoy-moved', x: 304, y: 402, r: 48, kind: 'moved', label: 'the buoy drifted right' },
      { id: 'extra-barrel', x: 522, y: 394, r: 34, kind: 'added', label: 'an extra barrel on the dock' },
      { id: 'dock-cat-gone', x: 452, y: 396, r: 38, kind: 'missing', label: 'the dock cat slipped away' },
    ],
    paint: paintHarbor,
  },
  {
    id: 'market', name: 'Night Market', sub: 'lanterns, lemons & string lights', par: 100,
    diffs: [
      { id: 'moon-full', x: 502, y: 66, r: 42, kind: 'pattern', label: 'the crescent became a full moon' },
      { id: 'bulb-gone', x: 153, y: 112, r: 30, kind: 'missing', label: 'one string-light bulb went out' },
      { id: 'lemons-gone', x: 168, y: 312, r: 36, kind: 'missing', label: 'the lemons sold out' },
      { id: 'awning-color', x: 294, y: 244, r: 48, kind: 'repainted', label: 'the middle awning changed colour' },
      { id: 'extra-cake', x: 535, y: 330, r: 34, kind: 'added', label: 'an extra cake appeared' },
      { id: 'sign-star', x: 270, y: 195, r: 30, kind: 'pattern', label: 'the sign gained a star' },
      { id: 'hat-gone', x: 196, y: 352, r: 34, kind: 'missing', label: 'a shopper lost their hat' },
      { id: 'market-cat-gone', x: 96, y: 412, r: 36, kind: 'missing', label: 'the market cat wandered off' },
      { id: 'lantern-green', x: 560, y: 216, r: 38, kind: 'repainted', label: 'the paper lantern turned green' },
    ],
    paint: paintMarket,
  },
  {
    id: 'alpine', name: 'Alpine Cabin', sub: 'snow, smoke & a proud snowman', par: 100,
    diffs: [
      { id: 'alpine-cloud-gone', x: 168, y: 116, r: 38, kind: 'missing', label: 'a small cloud vanished' },
      { id: 'extra-peak-snow', x: 516, y: 168, r: 46, kind: 'added', label: 'extra snow on the right peak' },
      { id: 'skater-added', x: 196, y: 386, r: 40, kind: 'added', label: 'a skater glided onto the lake' },
      { id: 'pine-gone', x: 512, y: 300, r: 42, kind: 'missing', label: 'a pine tree is missing' },
      { id: 'roof-color', x: 445, y: 282, r: 52, kind: 'repainted', label: 'the cabin roof changed colour' },
      { id: 'smoke-gone', x: 502, y: 228, r: 42, kind: 'missing', label: 'the chimney smoke stopped' },
      { id: 'window-dark', x: 481, y: 337, r: 30, kind: 'pattern', label: 'a cabin window went dark' },
      { id: 'sled-gone', x: 479, y: 420, r: 40, kind: 'missing', label: 'the red sled is gone' },
      { id: 'carrot-long', x: 252, y: 360, r: 36, kind: 'resized', label: 'the carrot nose grew longer' },
      { id: 'snowman-hat', x: 238, y: 322, r: 34, kind: 'repainted', label: 'the snowman hat turned red' },
      { id: 'scarf-gone', x: 238, y: 378, r: 34, kind: 'missing', label: 'the snowman lost his scarf' },
    ],
    paint: paintAlpine,
  },
  {
    id: 'desert', name: 'Desert Oasis', sub: 'palms, a camel & hot sand', par: 95,
    diffs: [
      { id: 'sun-bigger', x: 96, y: 84, r: 52, kind: 'resized', label: 'the sun swelled bigger' },
      { id: 'desert-cloud-gone', x: 500, y: 110, r: 40, kind: 'missing', label: 'a cloud evaporated' },
      { id: 'vulture-gone', x: 250, y: 92, r: 34, kind: 'missing', label: 'the big bird flew off' },
      { id: 'coconuts-gone', x: 120, y: 282, r: 34, kind: 'missing', label: 'the coconuts fell' },
      { id: 'palm-gone', x: 350, y: 330, r: 48, kind: 'missing', label: 'a young palm is missing' },
      { id: 'tent-color', x: 420, y: 356, r: 56, kind: 'repainted', label: 'the tent changed colour' },
      { id: 'tent-flag-gone', x: 434, y: 286, r: 32, kind: 'missing', label: 'the tent flag vanished' },
      { id: 'saddle-color', x: 128, y: 300, r: 38, kind: 'repainted', label: 'the camel saddle changed colour' },
      { id: 'cactus-flower', x: 540, y: 352, r: 36, kind: 'added', label: 'the cactus bloomed' },
      { id: 'extra-pot', x: 516, y: 408, r: 34, kind: 'added', label: 'an extra clay pot appeared' },
    ],
    paint: paintDesert,
  },
];
