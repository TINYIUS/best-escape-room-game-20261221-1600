// room.js — draws the clockmaker's workshop in one frame: moonlit window,
// bookshelf, stopped clock, painting with a safe behind it, desk, rug,
// vent, and the triple-locked door with its keypad.
export const W = 1280;
export const H = 640;

export const HOTSPOTS = [
  { id: 'window', x: 62, y: 70, w: 190, h: 300, label: 'Window' },
  { id: 'books', x: 300, y: 120, w: 210, h: 330, label: 'Bookshelf' },
  { id: 'clock', x: 566, y: 52, w: 150, h: 190, label: 'Stopped clock' },
  { id: 'painting', x: 758, y: 92, w: 196, h: 236, label: 'Painting' },
  { id: 'desk', x: 470, y: 392, w: 330, h: 128, label: 'Desk drawer' },
  { id: 'rug', x: 430, y: 540, w: 380, h: 74, label: 'Rug' },
  { id: 'vent', x: 866, y: 452, w: 104, h: 76, label: 'Wall vent' },
  { id: 'keypad', x: 992, y: 252, w: 58, h: 92, label: 'Keypad lock' },
  { id: 'padlock', x: 1072, y: 318, w: 66, h: 84, label: 'Chain padlock' },
  { id: 'door', x: 1062, y: 84, w: 168, h: 470, label: 'Door' },
];

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}
function grad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}
function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawWallsAndFloor(ctx) {
  grad(ctx, 0, 0, W, 478, [[0, '#3a2f4a'], [0.55, '#2e2440'], [1, '#241b33']]);
  // damask wallpaper diamonds, faint
  ctx.strokeStyle = 'rgba(200,170,255,0.05)';
  ctx.lineWidth = 1;
  for (let x = -40; x < W; x += 56) {
    for (let y = 10; y < 470; y += 56) {
      ctx.beginPath();
      ctx.moveTo(x + 28, y);
      ctx.lineTo(x + 56, y + 28);
      ctx.lineTo(x + 28, y + 56);
      ctx.lineTo(x, y + 28);
      ctx.closePath();
      ctx.stroke();
    }
  }
  // wainscot + skirting
  grad(ctx, 0, 420, W, 58, [[0, '#2a1d16'], [1, '#1d130d']]);
  rect(ctx, 0, 416, W, 6, '#4a3421');
  // floorboards in perspective
  grad(ctx, 0, 478, W, H - 478, [[0, '#4b3421'], [1, '#2c1d11']]);
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  for (let i = 0; i <= 14; i++) {
    const topX = 90 + i * 82;
    ctx.beginPath();
    ctx.moveTo(topX, 478);
    ctx.lineTo(topX + (topX - W / 2) * 0.55, H);
    ctx.stroke();
  }
  for (const y of [512, 556, 606]) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  rect(ctx, 0, 474, W, 5, 'rgba(0,0,0,0.5)');
}

function drawWindow(ctx, t) {
  const x = 70, y = 78, w = 174, h = 284;
  // moonlight shaft
  const shaft = ctx.createLinearGradient(x, y, x + 430, H);
  shaft.addColorStop(0, 'rgba(170,200,255,0.20)');
  shaft.addColorStop(1, 'rgba(170,200,255,0)');
  ctx.fillStyle = shaft;
  ctx.beginPath();
  ctx.moveTo(x + 8, y + h);
  ctx.lineTo(x + w - 8, y + h);
  ctx.lineTo(x + 470, H);
  ctx.lineTo(x + 120, H);
  ctx.closePath();
  ctx.fill();
  grad(ctx, x - 10, y - 10, w + 20, h + 20, [[0, '#241610'], [1, '#170d08']]);
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#101c3d');
  sky.addColorStop(1, '#2c3d66');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // stars, fixed pattern
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const stars = [[18, 30], [52, 66], [96, 22], [140, 54], [30, 120], [150, 130], [74, 96], [118, 160], [44, 196], [156, 214], [88, 238]];
  for (const [sx, sy] of stars) ctx.fillRect(x + sx, y + sy, 2, 2);
  // moon with halo
  const halo = ctx.createRadialGradient(x + 122, y + 74, 6, x + 122, y + 74, 74);
  halo.addColorStop(0, 'rgba(235,242,255,0.55)');
  halo.addColorStop(1, 'rgba(235,242,255,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(x + 40, y, 164, 160);
  circle(ctx, x + 122, y + 74, 30, '#eef2e2');
  circle(ctx, x + 110, y + 64, 26, 'rgba(210,218,200,0.55)');
  circle(ctx, x + 132, y + 88, 6, 'rgba(190,198,180,0.7)');
  circle(ctx, x + 112, y + 58, 4, 'rgba(190,198,180,0.7)');
  // rooftops silhouette
  ctx.fillStyle = '#0b1122';
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + h - 44);
  ctx.lineTo(x + 46, y + h - 74);
  ctx.lineTo(x + 92, y + h - 44);
  ctx.lineTo(x + 128, y + h - 64);
  ctx.lineTo(x + w, y + h - 36);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd97a';
  ctx.fillRect(x + 30, y + h - 34, 7, 9);
  ctx.fillRect(x + 132, y + h - 28, 7, 9);
  // frame bars + sill
  rect(ctx, x + w / 2 - 4, y, 8, h, '#241610');
  rect(ctx, x, y + h / 2 - 4, w, 8, '#241610');
  rect(ctx, x - 16, y + h + 8, w + 32, 12, '#33200f');
  // curtains
  for (const side of [0, 1]) {
    const cx = side ? x + w - 6 : x - 26;
    grad(ctx, cx, y - 16, 34, h + 26, [[0, '#5d2440'], [1, '#3c1429']]);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (let i = 1; i < 4; i++) ctx.fillRect(cx + i * 8, y - 16, 3, h + 26);
  }
  rect(ctx, x - 34, y - 24, w + 68, 8, '#8a6f3f');
  circle(ctx, x - 38, y - 20, 8, '#c9a45c');
  circle(ctx, x + w + 38, y - 20, 8, '#c9a45c');
  void t;
}

const BOOK_COLORS = ['#7a2e35', '#b8862e', '#5b4a8a', '#2e5d50', '#8a5a2e', '#31456e', '#6e2e4f', '#476b2e'];

function drawBookshelf(ctx) {
  const x = 306, y = 128, w = 198, h = 322;
  grad(ctx, x, y, w, h, [[0, '#33200f'], [1, '#201307']]);
  rect(ctx, x + 8, y + 8, w - 16, h - 16, '#160c05');
  for (let shelf = 0; shelf < 3; shelf++) {
    const sy = y + 18 + shelf * 102;
    let bx = x + 16;
    let seed = shelf * 7 + 3;
    while (bx < x + w - 34) {
      seed = (seed * 37 + 11) % 97;
      const bw = 13 + (seed % 9);
      const bh = 66 + (seed % 18);
      const color = BOOK_COLORS[seed % BOOK_COLORS.length];
      grad(ctx, bx, sy + 84 - bh, bw, bh, [[0, color], [1, 'rgba(0,0,0,0.55)']]);
      rect(ctx, bx + 2, sy + 84 - bh + 8, bw - 4, 3, 'rgba(240,220,160,0.75)');
      rect(ctx, bx + 2, sy + 84 - bh + 16, bw - 4, 2, 'rgba(240,220,160,0.45)');
      bx += bw + 2;
    }
    rect(ctx, x + 10, sy + 84, w - 20, 9, '#3d2712');
  }
  // the three ribbon books on the middle shelf, pulled slightly out
  const ribbons = [['#a4123f', 'crimson'], ['#d9a521', 'gold'], ['#7b4bb7', 'violet']];
  ribbons.forEach(([color], i) => {
    const bx = x + 58 + i * 34;
    const by = y + 120 + 84 - 78;
    grad(ctx, bx, by - 7, 27, 85, [[0, color], [1, 'rgba(0,0,0,0.5)']]);
    rect(ctx, bx + 3, by + 2, 21, 4, '#f0dfae');
    rect(ctx, bx + 3, by + 58, 21, 3, '#f0dfae');
    // ribbon tail hanging from each
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(bx + 9, by + 78);
    ctx.lineTo(bx + 18, by + 78);
    ctx.lineTo(bx + 15, by + 98);
    ctx.lineTo(bx + 13.5, by + 92);
    ctx.lineTo(bx + 12, by + 98);
    ctx.closePath();
    ctx.fill();
  });
  rect(ctx, x - 6, y - 12, w + 12, 14, '#402a13');
}

function drawClock(ctx) {
  const cx = 641, cy = 128, r = 66;
  // pendulum case below the dial
  grad(ctx, cx - 34, cy + 40, 68, 118, [[0, '#3a2410'], [1, '#221305']]);
  rect(ctx, cx - 24, cy + 52, 48, 96, 'rgba(20,26,44,0.85)');
  ctx.strokeStyle = '#c9a45c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 56);
  ctx.lineTo(cx - 13, cy + 128);
  ctx.stroke();
  circle(ctx, cx - 15, cy + 134, 13, '#d9a521');
  circle(ctx, cx - 19, cy + 130, 4, '#f3d98a');
  // dial
  circle(ctx, cx, cy, r + 9, '#2c1a08');
  circle(ctx, cx, cy, r + 4, '#8a6f3f');
  const face = ctx.createRadialGradient(cx - 18, cy - 20, 8, cx, cy, r);
  face.addColorStop(0, '#f7ecc9');
  face.addColorStop(1, '#d9c48f');
  circle(ctx, cx, cy, r, face);
  ctx.fillStyle = '#3a2a14';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  numerals.forEach((n, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(n, cx + Math.cos(a) * (r - 17), cy + Math.sin(a) * (r - 17));
  });
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const inner = i % 5 === 0 ? r - 8 : r - 5;
    ctx.strokeStyle = '#5d4a2b';
    ctx.lineWidth = i % 5 === 0 ? 2.4 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    ctx.lineTo(cx + Math.cos(a) * (r - 2), cy + Math.sin(a) * (r - 2));
    ctx.stroke();
  }
  // stopped at 7:42 — the hour she left, and the keypad's secret
  const hourA = ((7 + 42 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = (42 / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#241806';
  ctx.lineCap = 'round';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hourA) * 34, cy + Math.sin(hourA) * 34);
  ctx.stroke();
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minA) * 50, cy + Math.sin(minA) * 50);
  ctx.stroke();
  circle(ctx, cx, cy, 6, '#8a6f3f');
  ctx.fillStyle = '#6b5322';
  ctx.font = 'italic 12px Georgia, serif';
  ctx.fillText('tempus fugit', cx, cy + 30);
}

function drawPaintingAndSafe(ctx, state) {
  const x = 764, y = 98, w = 184, h = 224;
  if (state.paintingMoved) {
    // the wall safe, revealed
    grad(ctx, x + 22, y + 34, w - 44, h - 68, [[0, '#3d4149'], [1, '#22252c']]);
    ctx.strokeStyle = '#14161b';
    ctx.lineWidth = 4;
    ctx.strokeRect(x + 22, y + 34, w - 44, h - 68);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 30, y + 42, w - 60, h - 84);
    // three colour dials
    state.dials.forEach((color, i) => {
      const dx = x + 58 + i * 42;
      const dy = y + 108;
      circle(ctx, dx, dy, 17, '#14161b');
      circle(ctx, dx, dy, 14, color.hex);
      rect(ctx, dx - 2, dy - 14, 4, 8, '#f0dfae');
    });
    // handle wheel
    const hx = x + w / 2, hy = y + 168;
    ctx.strokeStyle = state.safeOpen ? '#9fe8b0' : '#c9a45c';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(hx, hy, 21, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const a = i * (Math.PI * 2 / 3) + (state.safeOpen ? 0.7 : 0);
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + Math.cos(a) * 21, hy + Math.sin(a) * 21);
      ctx.stroke();
    }
    ctx.fillStyle = '#aeb6c4';
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(state.safeOpen ? 'SAFE OPEN' : 'COLOUR SAFE', hx, y + 58);
    // painting swung aside on its hinge
    ctx.save();
    ctx.translate(x - 34, y);
    ctx.transform(0.24, 0.05, 0, 1, 0, 0);
    drawPaintingFace(ctx, 0, 0, w, h);
    ctx.restore();
  } else {
    drawPaintingFace(ctx, x, y, w, h);
  }
}

function drawPaintingFace(ctx, x, y, w, h) {
  grad(ctx, x - 8, y - 8, w + 16, h + 16, [[0, '#8a6f3f'], [0.5, '#5d4a22'], [1, '#8a6f3f']]);
  const art = ctx.createLinearGradient(0, y, 0, y + h);
  art.addColorStop(0, '#1c2b52');
  art.addColorStop(0.62, '#4a3566');
  art.addColorStop(1, '#141020');
  ctx.fillStyle = art;
  ctx.fillRect(x, y, w, h);
  circle(ctx, x + w - 44, y + 44, 19, '#eef2e2');
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  for (const [sx, sy] of [[24, 30], [62, 18], [104, 40], [40, 74], [140, 84]]) {
    ctx.fillRect(x + sx, y + sy, 2, 2);
  }
  // a lone tower on a hill, one lit window
  ctx.fillStyle = '#0d0a18';
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.quadraticCurveTo(x + w * 0.45, y + h - 96, x + w, y + h - 30);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  rect(ctx, x + 66, y + 84, 34, 92, '#0d0a18');
  ctx.beginPath();
  ctx.moveTo(x + 60, y + 86);
  ctx.lineTo(x + 83, y + 52);
  ctx.lineTo(x + 106, y + 86);
  ctx.closePath();
  ctx.fill();
  rect(ctx, x + 78, y + 104, 10, 14, '#ffd97a');
  ctx.strokeStyle = 'rgba(240,223,174,0.5)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
}

function drawDesk(ctx, state) {
  const x = 478, y = 404, w = 314;
  // lamp glow
  const glow = ctx.createRadialGradient(x + 52, y - 58, 8, x + 52, y - 58, 250);
  glow.addColorStop(0, 'rgba(255,205,110,0.34)');
  glow.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 210, y - 320, 560, 470);
  // desktop + body
  grad(ctx, x - 12, y, w + 24, 20, [[0, '#5d3d1e'], [1, '#3d2712']]);
  grad(ctx, x, y + 20, w, 96, [[0, '#402a13'], [1, '#2a1a09']]);
  rect(ctx, x + 14, y + 116, 18, 44, '#241305');
  rect(ctx, x + w - 32, y + 116, 18, 44, '#241305');
  // drawer front
  const dx = x + 96, dy = y + 34, dw = 150, dh = 62;
  if (state.drawerOpen) {
    rect(ctx, dx - 8, dy + 8, dw + 16, dh, '#170d04');
    grad(ctx, dx - 14, dy + dh - 6, dw + 28, 20, [[0, '#6b4a26'], [1, '#402a13']]);
    rect(ctx, dx + 18, dy + 20, 52, 30, '#e8ddc8');
    ctx.fillStyle = '#7a2e35';
    ctx.font = 'italic 11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('for you', dx + 44, dy + 38);
  } else {
    grad(ctx, dx, dy, dw, dh, [[0, '#4f3418'], [1, '#38220d']]);
    ctx.strokeStyle = 'rgba(240,220,160,0.28)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(dx + 7, dy + 7, dw - 14, dh - 14);
    circle(ctx, dx + dw / 2, dy + dh / 2 - 4, 7, '#c9a45c');
    rect(ctx, dx + dw / 2 - 2.5, dy + dh / 2 - 2, 5, 10, '#2c1a08');
  }
  // side cupboard lines
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.strokeRect(x + 16, y + 32, 62, 68);
  ctx.strokeRect(x + w - 78, y + 32, 62, 68);
  // desk lamp
  ctx.strokeStyle = '#1d1d22';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 40, y);
  ctx.lineTo(x + 40, y - 44);
  ctx.lineTo(x + 58, y - 66);
  ctx.stroke();
  ctx.fillStyle = '#1f5d46';
  ctx.beginPath();
  ctx.moveTo(x + 34, y - 52);
  ctx.lineTo(x + 84, y - 52);
  ctx.lineTo(x + 72, y - 80);
  ctx.lineTo(x + 46, y - 80);
  ctx.closePath();
  ctx.fill();
  circle(ctx, x + 59, y - 50, 7, '#ffe9a8');
  // scattered gears + magnifier + teacup on the desk
  drawGear(ctx, x + 150, y - 8, 17, 9, '#c9a45c');
  drawGear(ctx, x + 186, y - 5, 12, 8, '#9a7a44');
  drawGear(ctx, x + 128, y - 4, 10, 7, '#b08a4e');
  ctx.strokeStyle = '#c9a45c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 238, y - 12, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 248, y - 2);
  ctx.lineTo(x + 266, y + 8);
  ctx.stroke();
  ctx.fillStyle = 'rgba(190,220,255,0.22)';
  ctx.beginPath();
  ctx.arc(x + 238, y - 12, 13, 0, Math.PI * 2);
  ctx.fill();
  grad(ctx, x + 282, y - 18, 30, 18, [[0, '#e8ddc8'], [1, '#b8a888']]);
  ctx.strokeStyle = '#e8ddc8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 316, y - 10, 7, -1.1, 1.1);
  ctx.stroke();
  // chair silhouette
  ctx.fillStyle = 'rgba(16,9,4,0.92)';
  rect(ctx, x + 120, y + 128, 92, 14, 'rgba(16,9,4,0.92)');
  rect(ctx, x + 126, y + 66, 12, 72, 'rgba(16,9,4,0.92)');
  rect(ctx, x + 194, y + 66, 12, 72, 'rgba(16,9,4,0.92)');
  rect(ctx, x + 126, y + 66, 80, 12, 'rgba(16,9,4,0.92)');
  rect(ctx, x + 130, y + 142, 10, 40, 'rgba(16,9,4,0.92)');
  rect(ctx, x + 192, y + 142, 10, 40, 'rgba(16,9,4,0.92)');
}

function drawGear(ctx, cx, cy, r, teeth, color) {
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.fillRect(r - 3, -3, 7, 6);
    ctx.restore();
  }
  circle(ctx, cx, cy, r, color);
  circle(ctx, cx, cy, r * 0.42, '#2c1d11');
}

function drawRugAndPlant(ctx, state) {
  // rug, corner turned up once searched
  const x = 438, y = 546, w = 364, h = 68;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + 30, y);
  ctx.lineTo(x + w - 30, y);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  const rug = ctx.createLinearGradient(0, y, 0, y + h);
  rug.addColorStop(0, '#6e2440');
  rug.addColorStop(1, '#471627');
  ctx.fillStyle = rug;
  ctx.fill();
  ctx.clip();
  ctx.strokeStyle = 'rgba(240,200,120,0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 26, y + 8, w - 52, h - 16);
  ctx.strokeStyle = 'rgba(240,200,120,0.3)';
  for (let i = 0; i < 7; i++) {
    const cx = x + 62 + i * 42;
    ctx.beginPath();
    ctx.moveTo(cx, y + 16);
    ctx.lineTo(cx + 16, y + h / 2);
    ctx.lineTo(cx, y + h - 16);
    ctx.lineTo(cx - 16, y + h / 2);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();
  if (state.rugSearched) {
    ctx.fillStyle = '#8a3a58';
    ctx.beginPath();
    ctx.moveTo(x + w - 74, y + h);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x + w - 30, y + h - 34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.moveTo(x + w - 74, y + h);
    ctx.lineTo(x + w - 30, y + h - 34);
    ctx.lineTo(x + w - 52, y + h - 6);
    ctx.closePath();
    ctx.fill();
  }
  // potted fern by the bookshelf
  const px = 268, py = 478;
  ctx.strokeStyle = '#2e6b46';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(px, py - 26);
    ctx.quadraticCurveTo(px + i * 16, py - 84, px + i * 30, py - 62 - Math.abs(i) * -6);
    ctx.stroke();
  }
  grad(ctx, px - 27, py - 30, 54, 46, [[0, '#9a4a2e'], [1, '#5d2a18']]);
  rect(ctx, px - 31, py - 36, 62, 10, '#b05a38');
}

function drawVent(ctx, state) {
  const x = 872, y = 458, w = 92, h = 64;
  grad(ctx, x, y, w, h, [[0, '#454a55'], [1, '#262a32']]);
  ctx.strokeStyle = '#14161b';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  if (state.ventOpen) {
    rect(ctx, x + 6, y + 6, w - 12, h - 12, '#05060a');
    // grille leaning against the skirting below, slats and all
    ctx.save();
    ctx.translate(x + 4, y + h + 58);
    ctx.transform(1, 0, -0.16, 0.72, 0, 0);
    grad(ctx, 0, -h, w, h, [[0, '#454a55'], [1, '#262a32']]);
    for (let i = 0; i < 5; i++) rect(ctx, 10, -h + 10 + i * 11, w - 20, 5, '#14161b');
    ctx.restore();
  } else {
    for (let i = 0; i < 5; i++) {
      rect(ctx, x + 10, y + 10 + i * 11, w - 20, 5, '#14161b');
      rect(ctx, x + 10, y + 15 + i * 11, w - 20, 1.6, 'rgba(255,255,255,0.16)');
    }
    for (const [sx, sy] of [[8, 8], [w - 8, 8], [8, h - 8], [w - 8, h - 8]]) {
      circle(ctx, x + sx, y + sy, 4, '#c9ccd4');
      ctx.strokeStyle = '#555a66';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + sx - 3, y + sy);
      ctx.lineTo(x + sx + 3, y + sy);
      ctx.stroke();
    }
  }
}

function drawDoorAndLocks(ctx, state, t) {
  const x = 1068, y = 92, w = 156, h = 462;
  // dawn light spilling once escaped
  if (state.escaped) {
    const dawn = ctx.createLinearGradient(x, 0, x - 420, H);
    dawn.addColorStop(0, 'rgba(255,196,110,0.5)');
    dawn.addColorStop(1, 'rgba(255,196,110,0)');
    ctx.fillStyle = dawn;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x - 430, H);
    ctx.closePath();
    ctx.fill();
  }
  grad(ctx, x - 14, y - 14, w + 28, h + 14, [[0, '#241610'], [1, '#170d08']]);
  if (state.escaped) {
    const sky = ctx.createLinearGradient(0, y, 0, y + h);
    sky.addColorStop(0, '#f7c873');
    sky.addColorStop(0.55, '#f2a56b');
    sky.addColorStop(1, '#7a4a63');
    ctx.fillStyle = sky;
    ctx.fillRect(x, y, w, h);
    circle(ctx, x + w / 2, y + 150, 34, '#fff3cf');
    ctx.fillStyle = 'rgba(70,40,60,0.85)';
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.quadraticCurveTo(x + 60, y + h - 90, x + w, y + h - 40);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();
    // door swung open toward the viewer
    ctx.save();
    ctx.translate(x, y);
    ctx.transform(0.42, 0.05, 0, 1, 0, 0);
    drawDoorSlab(ctx, 0, 0, w, h, state);
    ctx.restore();
  } else {
    drawDoorSlab(ctx, x, y, w, h, state);
  }
  drawKeypadPanel(ctx, state, t);
}

function drawDoorSlab(ctx, x, y, w, h, state) {
  grad(ctx, x, y, w, h, [[0, '#4a2e17'], [0.5, '#3a2311'], [1, '#2c1a0b']]);
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x + (w / 4) * i, y + 6);
    ctx.lineTo(x + (w / 4) * i, y + h - 6);
    ctx.stroke();
  }
  for (const py of [y + 34, y + 196, y + 356]) {
    ctx.strokeStyle = 'rgba(240,220,160,0.20)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 18, py, w - 36, 118);
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.strokeRect(x + 24, py + 6, w - 48, 106);
  }
  // iron bands
  for (const by of [y + 16, y + h - 34]) {
    rect(ctx, x, by, w, 18, '#22242b');
    for (let i = 0; i < 5; i++) circle(ctx, x + 16 + i * 32, by + 9, 3.4, '#565c6a');
  }
  // deadbolt (lock 3) with keyhole
  const bx = x + 14, by = y + 252;
  grad(ctx, bx, by, 44, 58, [[0, state.deadboltOpen ? '#3f6b4d' : '#3d4149'], [1, '#1c1f26']]);
  circle(ctx, bx + 22, by + 22, 8, '#c9a45c');
  rect(ctx, bx + 19, by + 26, 6, 13, '#14100a');
  ctx.fillStyle = state.deadboltOpen ? '#9fe8b0' : '#aeb6c4';
  ctx.font = '10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.deadboltOpen ? 'OPEN' : 'IRON KEY', bx + 22, by + 52);
  // handle ring
  ctx.strokeStyle = '#c9a45c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x + w - 30, y + 292, 17, 0, Math.PI * 2);
  ctx.stroke();
  circle(ctx, x + w - 30, y + 268, 8, '#8a6f3f');
  // chain + padlock (lock 1)
  if (!state.chainOpen) {
    ctx.strokeStyle = '#6a707c';
    ctx.lineWidth = 5;
    ctx.setLineDash([9, 6]);
    ctx.beginPath();
    ctx.moveTo(x - 6, y + 216);
    ctx.quadraticCurveTo(x + w / 2, y + 262, x + w + 6, y + 216);
    ctx.stroke();
    ctx.setLineDash([]);
    const px = x + w / 2, py = y + 246;
    ctx.strokeStyle = '#c9ccd4';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(px, py, 17, Math.PI, 0);
    ctx.stroke();
    grad(ctx, px - 24, py, 48, 44, [[0, '#d9a521'], [1, '#8a5f10']]);
    circle(ctx, px, py + 18, 6, '#2c1a08');
    rect(ctx, px - 2.5, py + 21, 5, 11, '#2c1a08');
  } else {
    ctx.strokeStyle = 'rgba(106,112,124,0.75)';
    ctx.lineWidth = 5;
    ctx.setLineDash([9, 6]);
    ctx.beginPath();
    ctx.moveTo(x - 4, y + 216);
    ctx.quadraticCurveTo(x + 16, y + 330, x + 40, y + h - 24);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawKeypadPanel(ctx, state, t) {
  const x = 996, y = 258, w = 52, h = 86;
  grad(ctx, x, y, w, h, [[0, '#33363f'], [1, '#1b1e25']]);
  ctx.strokeStyle = '#0e1015';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  // display
  rect(ctx, x + 7, y + 8, w - 14, 17, state.keypadOpen ? '#12351e' : '#0c1a10');
  ctx.fillStyle = state.keypadOpen ? '#9fe8b0' : '#5fd68a';
  ctx.font = 'bold 12px Courier New, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(state.keypadOpen ? 'OPEN' : '• • •', x + w / 2, y + 21);
  // 3x3 keys + status LED
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const kx = x + 8 + c * 13.5, ky = y + 32 + r * 14;
      grad(ctx, kx, ky, 11, 11, [[0, '#4d515e'], [1, '#2a2e38']]);
      ctx.fillStyle = '#d8dce6';
      ctx.font = '8px Georgia, serif';
      ctx.fillText(String(r * 3 + c + 1), kx + 5.5, ky + 8.5);
    }
  }
  const blink = state.keypadOpen || Math.floor(t / 700) % 2 === 0;
  circle(ctx, x + w - 9, y + h - 8, 3.4, blink ? (state.keypadOpen ? '#57e389' : '#e35d5d') : '#5d2a2a');
  ctx.fillStyle = '#aeb6c4';
  ctx.font = '9px Georgia, serif';
  ctx.fillText('CODE', x + 15, y + h - 5);
}

function drawDustAndVignette(ctx, t) {
  ctx.fillStyle = 'rgba(255,240,200,0.5)';
  for (let i = 0; i < 26; i++) {
    const px = (i * 173 + Math.sin(t / 2400 + i) * 22 + 1280) % 1280;
    const py = (i * 97 + t / 90 + Math.cos(t / 3100 + i * 2) * 14) % 620;
    ctx.globalAlpha = 0.10 + (i % 4) * 0.05;
    ctx.beginPath();
    ctx.arc(px, py, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, W * 0.72);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(4,2,10,0.62)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

export function drawRoom(ctx, state, t, hoverId) {
  drawWallsAndFloor(ctx);
  drawWindow(ctx, t);
  drawBookshelf(ctx);
  drawClock(ctx);
  drawPaintingAndSafe(ctx, state);
  drawVent(ctx, state);
  drawRugAndPlant(ctx, state);
  drawDesk(ctx, state);
  drawDoorAndLocks(ctx, state, t);
  if (hoverId) {
    const spot = HOTSPOTS.find((s) => s.id === hoverId);
    if (spot) {
      ctx.strokeStyle = 'rgba(255,217,122,0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 6]);
      ctx.strokeRect(spot.x, spot.y, spot.w, spot.h);
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(10,6,2,0.85)';
      const label = spot.label;
      ctx.font = '15px Georgia, serif';
      const tw = ctx.measureText(label).width + 22;
      const lx = Math.min(Math.max(spot.x + spot.w / 2 - tw / 2, 6), W - tw - 6);
      const ly = Math.max(spot.y - 34, 6);
      ctx.beginPath();
      ctx.roundRect(lx, ly, tw, 26, 13);
      ctx.fill();
      ctx.fillStyle = '#f3e3b3';
      ctx.textAlign = 'center';
      ctx.fillText(label, lx + tw / 2, ly + 18);
    }
  }
  drawDustAndVignette(ctx, t);
}
