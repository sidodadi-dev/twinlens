// Shared painter's kit: every plate is drawn from these shapes, so a pair
// shares one style and only the planted differences change.
// Plate space is 588 x 441.
export const W = 588;
export const H = 441;

export function sky(c, top, mid, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
}
export function disc(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function ring(c, x, y, r, stroke, width = 3) {
  c.strokeStyle = stroke; c.lineWidth = width;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
}
export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill;
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill();
}
export function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}
export function rrect(c, x, y, w, h, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
export function poly(c, pts, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fill();
}
export function line(c, x1, y1, x2, y2, stroke, width = 3, cap = 'round') {
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = cap;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function curve(c, pts, stroke, width = 3) {
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  c.stroke();
}
export function sun(c, x, y, r, face = false) {
  disc(c, x, y, r * 1.55, 'rgba(255,214,110,.35)');
  disc(c, x, y, r, '#ffd66e');
  ring(c, x, y, r, '#e8a93d', 3);
  if (face) {
    disc(c, x - r * 0.34, y - r * 0.12, r * 0.09, '#8a5a1d');
    disc(c, x + r * 0.34, y - r * 0.12, r * 0.09, '#8a5a1d');
    c.strokeStyle = '#8a5a1d'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.arc(x, y + r * 0.08, r * 0.42, 0.25, Math.PI - 0.25); c.stroke();
    disc(c, x - r * 0.58, y + r * 0.3, r * 0.16, 'rgba(240,140,90,.65)');
    disc(c, x + r * 0.58, y + r * 0.3, r * 0.16, 'rgba(240,140,90,.65)');
  }
}
export function moon(c, x, y, r, crescent = true) {
  disc(c, x, y, r * 1.6, 'rgba(240,238,200,.18)');
  disc(c, x, y, r, '#f2ecc8');
  if (crescent) disc(c, x + r * 0.45, y - r * 0.3, r * 0.82, 'rgba(0,0,0,0)');
  disc(c, x - r * 0.3, y + r * 0.25, r * 0.16, '#ddd3a4');
  disc(c, x + r * 0.2, y - r * 0.45, r * 0.11, '#ddd3a4');
}
export function crescentMoon(c, x, y, r, bg) {
  disc(c, x, y, r * 1.7, 'rgba(240,238,200,.16)');
  disc(c, x, y, r, '#f2ecc8');
  disc(c, x + r * 0.5, y - r * 0.35, r * 0.85, bg);
}
export function cloud(c, x, y, s, fill = 'rgba(255,255,255,.92)') {
  ellipse(c, x, y, 42 * s, 17 * s, fill);
  ellipse(c, x - 30 * s, y + 5 * s, 28 * s, 13 * s, fill);
  ellipse(c, x + 32 * s, y + 5 * s, 30 * s, 14 * s, fill);
  ellipse(c, x + 4 * s, y - 12 * s, 26 * s, 15 * s, fill);
}
export function bird(c, x, y, s, stroke = '#2c3e50') {
  curve(c, [[x - 13 * s, y], [x - 5 * s, y - 8 * s], [x, y - 1 * s]], stroke, 2.6 * s);
  curve(c, [[x, y - 1 * s], [x + 6 * s, y - 8 * s], [x + 14 * s, y]], stroke, 2.6 * s);
}
export function star(c, x, y, r, fill = '#fff6d8') {
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath(); c.fill();
}
export function pine(c, x, y, s, green = '#2e6b4f', trunk = '#6b4632') {
  rect(c, x - 4 * s, y - 26 * s, 8 * s, 28 * s, trunk);
  poly(c, [[x - 34 * s, y - 18 * s], [x + 34 * s, y - 18 * s], [x, y - 78 * s]], green);
  poly(c, [[x - 27 * s, y - 52 * s], [x + 27 * s, y - 52 * s], [x, y - 104 * s]], green);
  poly(c, [[x - 19 * s, y - 82 * s], [x + 19 * s, y - 82 * s], [x, y - 126 * s]], green);
}
export function roundTree(c, x, y, s, leaf = '#4d8f57', fruit = null) {
  rect(c, x - 5 * s, y - 52 * s, 10 * s, 54 * s, '#6b4632');
  line(c, x, y - 44 * s, x - 26 * s, y - 76 * s, '#6b4632', 7 * s);
  line(c, x, y - 48 * s, x + 28 * s, y - 82 * s, '#6b4632', 7 * s);
  disc(c, x, y - 104 * s, 46 * s, leaf);
  disc(c, x - 38 * s, y - 80 * s, 32 * s, leaf);
  disc(c, x + 38 * s, y - 80 * s, 32 * s, leaf);
  disc(c, x - 14 * s, y - 122 * s, 20 * s, 'rgba(255,255,255,.14)');
  if (fruit) {
    const spots = [[-30, -96], [8, -128], [34, -88], [-6, -82], [22, -112], [-42, -72]];
    for (const [dx, dy] of spots) disc(c, x + dx * s, y + dy * s, 5.5 * s, fruit);
  }
}
export function house(c, x, y, w, h, wall, roof, door = '#7a4a2b') {
  rect(c, x, y - h, w, h, wall);
  poly(c, [[x - 10, y - h], [x + w + 10, y - h], [x + w / 2, y - h - h * 0.52]], roof);
  rrect(c, x + w / 2 - 13, y - 46, 26, 46, 4, door);
  disc(c, x + w / 2 + 7, y - 23, 3, '#e8c96a');
  rect(c, x + 14, y - h + 22, 24, 24, '#ffe9a8');
  rect(c, x + w - 38, y - h + 22, 24, 24, '#ffe9a8');
  line(c, x + 26, y - h + 22, x + 26, y - h + 46, '#8a6a45', 2.5);
  line(c, x + w - 26, y - h + 22, x + w - 26, y - h + 46, '#8a6a45', 2.5);
}
export function windowLit(c, x, y, w, h, lit, frame = '#33414f') {
  rect(c, x - 2, y - 2, w + 4, h + 4, frame);
  rect(c, x, y, w, h, lit ? '#ffd97a' : '#54687c');
  if (lit) rect(c, x, y + h * 0.55, w, 3, 'rgba(160,110,40,.5)');
}
export function cat(c, x, y, s, fur = '#3a3f4a', tailUp = true) {
  ellipse(c, x, y, 26 * s, 15 * s, fur);
  disc(c, x + 24 * s, y - 14 * s, 13 * s, fur);
  poly(c, [[x + 15 * s, y - 24 * s], [x + 19 * s, y - 36 * s], [x + 24 * s, y - 25 * s]], fur);
  poly(c, [[x + 27 * s, y - 25 * s], [x + 33 * s, y - 36 * s], [x + 36 * s, y - 23 * s]], fur);
  disc(c, x + 20 * s, y - 15 * s, 2.2 * s, '#ffd66e');
  disc(c, x + 29 * s, y - 15 * s, 2.2 * s, '#ffd66e');
  if (tailUp) curve(c, [[x - 24 * s, y - 4 * s], [x - 38 * s, y - 22 * s], [x - 34 * s, y - 40 * s]], fur, 6 * s);
  else curve(c, [[x - 24 * s, y + 2 * s], [x - 42 * s, y + 8 * s], [x - 52 * s, y + 2 * s]], fur, 6 * s);
  line(c, x - 12 * s, y + 12 * s, x - 12 * s, y + 20 * s, fur, 6 * s);
  line(c, x + 14 * s, y + 12 * s, x + 14 * s, y + 20 * s, fur, 6 * s);
}
export function flower(c, x, y, s, petal, center = '#ffd66e') {
  line(c, x, y, x, y - 16 * s, '#3f7d4a', 2.6 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    disc(c, x + Math.cos(a) * 6 * s, y - 20 * s + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  disc(c, x, y - 20 * s, 4 * s, center);
}
export function grassTuft(c, x, y, s, green = '#4d8f57') {
  for (const dx of [-7, -3, 1, 5, 9]) {
    curve(c, [[x + dx * s, y], [x + dx * 1.5 * s, y - 11 * s], [x + dx * 2 * s, y - 17 * s]], green, 2.4 * s);
  }
}
export function lampPost(c, x, y, s, lit = true) {
  rect(c, x - 3 * s, y - 92 * s, 6 * s, 92 * s, '#2c3e50');
  rect(c, x - 10 * s, y - 4 * s, 20 * s, 6 * s, '#2c3e50');
  if (lit) disc(c, x, y - 104 * s, 26 * s, 'rgba(255,214,110,.35)');
  rrect(c, x - 11 * s, y - 118 * s, 22 * s, 26 * s, 4 * s, lit ? '#ffe9a8' : '#8fa3b5');
  poly(c, [[x - 15 * s, y - 118 * s], [x + 15 * s, y - 118 * s], [x, y - 132 * s]], '#2c3e50');
}
export function fence(c, x, y, n, s, wood = '#9a6b45') {
  for (let i = 0; i < n; i++) {
    const px = x + i * 26 * s;
    poly(c, [[px, y], [px, y - 34 * s], [px + 7 * s, y - 42 * s], [px + 14 * s, y - 34 * s], [px + 14 * s, y]], wood);
  }
  rect(c, x - 4, y - 30 * s, n * 26 * s, 5 * s, wood);
  rect(c, x - 4, y - 13 * s, n * 26 * s, 5 * s, wood);
}
export function waves(c, y, color, amp = 5, gap = 46, x0 = 0, x1 = W) {
  c.strokeStyle = color; c.lineWidth = 3; c.lineCap = 'round';
  for (let x = x0; x < x1; x += gap) {
    c.beginPath();
    c.arc(x + gap / 2, y, gap / 2.6, Math.PI * 1.08, Math.PI * 1.92);
    c.stroke();
  }
  void amp;
}
export function vignette(c) {
  const g = c.createRadialGradient(W / 2, H / 2, H * 0.52, W / 2, H / 2, H * 0.98);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(30,25,15,.20)');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
}
export function grain(c, rng, n = 260) {
  c.fillStyle = 'rgba(60,45,25,.05)';
  for (let i = 0; i < n; i++) c.fillRect(rng() * W, rng() * H, 2, 2);
}
