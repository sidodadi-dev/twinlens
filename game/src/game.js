// One play session: a plate pair, its differences, timer, streak, hints,
// markers, magnifier, confetti and the win/lose result.
import { SCENES, paintScene } from './scenes.js';
import { makeRng, shuffled, dailySeed } from './rng.js';
import { sfx } from './audio.js';
import { grantFindAchievements, storeSave } from './save.js';

const $ = (id) => document.getElementById(id);
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export class TwinlensGame {
  constructor(save, hooks) {
    this.save = save;
    this.hooks = hooks; // { onWin(result), onLose(result), onToast(text) }
    this.left = $('panel-left').getContext('2d');
    this.right = $('panel-right').getContext('2d');
    this.marksL = $('marks-left').getContext('2d');
    this.marksR = $('marks-right').getContext('2d');
    this.confettiCtx = $('confetti').getContext('2d');
    this.state = 'idle'; // idle | playing | paused | won | lost
    this.reticle = { x: 294, y: 220, shown: false };
    this.bursts = [];
    this.wrongMarks = [];
    this.confetti = [];
    this.hintPulse = null;
    this.lensOn = false;
    this.bindInput();
    this.lastTick = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  // ---- session setup -----------------------------------------------------
  start({ mode, sceneIndex, preFound = 0, preFoundIds = null, frozen = false }) {
    this.mode = mode;
    this.sceneIndex = sceneIndex;
    this.scene = SCENES[sceneIndex];
    let diffs = this.scene.diffs;
    this.dayKey = '';
    if (mode === 'daily') {
      const rng = makeRng(dailySeed());
      diffs = shuffled(diffs, rng).slice(0, Math.min(10, diffs.length));
      const now = new Date();
      this.dayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    }
    this.diffs = diffs;
    this.found = new Set();
    this.score = 0;
    this.streak = 1;
    this.bestStreak = 1;
    this.lastFindAt = -99;
    this.mistakes = 0;
    this.hintsLeft = 3;
    this.hintsUsed = 0;
    this.elapsed = 0;
    this.timeLimit = mode === 'timed' ? this.scene.par + 70 : Infinity;
    this.frozen = frozen;
    this.state = 'playing';
    this.bursts = [];
    this.wrongMarks = [];
    this.hintPulse = null;
    paintScene(this.left, this.scene, new Set());
    paintScene(this.right, this.scene, new Set(diffs.map((d) => d.id)));
    const preIds = preFoundIds ?? diffs.slice(0, Math.min(preFound, diffs.length - 1)).map((d) => d.id);
    for (const id of preIds) this.found.add(id);
    if (preIds.length > 0) { this.score = preIds.length * 150; this.streak = 3; this.bestStreak = 3; this.elapsed = 47; }
    this.buildPips();
    this.syncHud();
    this.message(this.mode === 'zen'
      ? 'Zen plate — no timer, no penalty. Just look.'
      : `Find all ${diffs.length} differences. Click either plate.`);
  }
  restart() {
    if (this.scene) this.start({ mode: this.mode, sceneIndex: this.sceneIndex });
  }
  pause() {
    if (this.state === 'playing') { this.state = 'paused'; return true; }
    return false;
  }
  resume() {
    if (this.state === 'paused') this.state = 'playing';
  }
  get remaining() { return this.diffs.length - this.found.size; }

  // ---- HUD ---------------------------------------------------------------
  buildPips() {
    const box = $('found-pips');
    box.innerHTML = '';
    this.diffs.forEach(() => {
      const pip = document.createElement('div');
      pip.className = 'pip';
      box.appendChild(pip);
    });
    this.syncPips();
  }
  syncPips() {
    [...$('found-pips').children].forEach((pip, i) => {
      pip.classList.toggle('on', i < this.found.size);
    });
  }
  syncHud() {
    const modeName = { campaign: 'Campaign', timed: 'Timed', zen: 'Zen', daily: 'Daily Double' }[this.mode];
    $('scene-name').textContent = this.scene.name;
    $('scene-sub').textContent = `${modeName} · Plate ${this.sceneIndex + 1} of 12 · ${this.scene.sub}`;
    $('remain-num').textContent = this.remaining;
    $('st-score').textContent = this.score;
    $('st-streak').textContent = `×${this.streak}`;
    $('st-hints').textContent = '●'.repeat(this.hintsLeft) + '○'.repeat(3 - this.hintsLeft);
    $('btn-hint').disabled = this.hintsLeft <= 0 || this.state !== 'playing';
    this.syncTime();
    this.syncPips();
  }
  syncTime() {
    const el = $('st-time');
    if (this.mode === 'timed') {
      const left = Math.max(0, this.timeLimit - this.elapsed);
      el.textContent = fmtTime(left);
      el.classList.toggle('danger', left <= 20 && this.state === 'playing');
    } else if (this.mode === 'zen') {
      el.textContent = '—';
      el.classList.remove('danger');
    } else {
      el.textContent = fmtTime(this.elapsed);
      el.classList.remove('danger');
    }
  }
  message(text) { $('message').textContent = text; }
  flashPenalty(text) {
    const el = $('penalty-flash');
    el.textContent = text;
    el.hidden = false;
    clearTimeout(this._flashTimer);
    this._flashTimer = setTimeout(() => { el.hidden = true; }, 900);
  }

  // ---- play actions ------------------------------------------------------
  markAt(x, y) {
    if (this.state !== 'playing') return 'ignored';
    let best = null;
    let bestDist = Infinity;
    for (const diff of this.diffs) {
      if (this.found.has(diff.id)) continue;
      const dist = Math.hypot(x - diff.x, y - diff.y);
      if (dist <= diff.r && dist < bestDist) { best = diff; bestDist = dist; }
    }
    if (best) {
      this.found.add(best.id);
      const quick = this.elapsed - this.lastFindAt <= 9;
      this.streak = quick ? Math.min(8, this.streak + 1) : 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      this.lastFindAt = this.elapsed;
      const gained = 100 * this.streak;
      this.score += gained;
      this.save.totalFound++;
      const fresh = grantFindAchievements(this.save, this.streak);
      storeSave(this.save);
      if (fresh.length) this.hooks.onToast(`Achievement unlocked!`);
      sfx.found(this.streak);
      this.bursts.push({ x: best.x, y: best.y, r: best.r, born: performance.now() });
      this.message(`Found: ${best.label}. +${gained}${this.streak > 1 ? ` (streak ×${this.streak})` : ''} — ${this.remaining} still hiding.`);
      this.syncHud();
      if (this.remaining === 0) this.win();
      return 'found';
    }
    // wrong click (ignore clicks on already-found rings)
    const onFound = this.diffs.some((diff) =>
      this.found.has(diff.id) && Math.hypot(x - diff.x, y - diff.y) <= diff.r);
    if (onFound) return 'already';
    this.mistakes++;
    this.streak = 1;
    sfx.wrong();
    this.wrongMarks.push({ x, y, born: performance.now() });
    if (this.mode === 'timed') {
      this.elapsed += 5;
      this.flashPenalty('−5s');
      this.message('Not a difference — 5 seconds gone. Look again.');
    } else if (this.mode === 'zen') {
      this.message('Not a difference. No penalty in Zen — keep looking.');
    } else {
      this.score = Math.max(0, this.score - 50);
      this.flashPenalty('−50');
      this.message('Not a difference. Streak reset, −50 points.');
    }
    this.syncHud();
    return 'wrong';
  }
  useHint() {
    if (this.state !== 'playing' || this.hintsLeft <= 0) return false;
    const hiding = this.diffs.filter((d) => !this.found.has(d.id));
    if (!hiding.length) return false;
    const pick = hiding[Math.floor(Math.random() * hiding.length)];
    this.hintsLeft--;
    this.hintsUsed++;
    this.streak = 1;
    if (this.mode !== 'zen') this.score = Math.max(0, this.score - 75);
    this.hintPulse = { x: pick.x, y: pick.y, r: pick.r, until: performance.now() + 2600 };
    sfx.hint();
    this.message(`Hint: something ${pick.kind} is pulsing. (${this.hintsLeft} hints left)`);
    this.syncHud();
    return true;
  }
  starsFor() {
    const par = this.scene.par * (this.mode === 'zen' ? 2 : 1);
    if (this.mistakes <= 2 && this.hintsUsed <= 1 && this.elapsed <= par * 1.5) return 3;
    if (this.mistakes <= 5 && this.elapsed <= par * 2.4) return 2;
    return 1;
  }
  result(won) {
    return {
      won, mode: this.mode, sceneId: this.scene.id, sceneIndex: this.sceneIndex,
      sceneName: this.scene.name, score: this.score, stars: won ? this.starsFor() : 0,
      seconds: Math.round(this.elapsed), mistakes: this.mistakes,
      hintsUsed: this.hintsUsed, bestStreak: this.bestStreak,
      found: this.found.size, total: this.diffs.length, dayKey: this.dayKey,
    };
  }
  win() {
    this.state = 'won';
    if (this.mode === 'timed') {
      const bonus = Math.max(0, Math.round(this.timeLimit - this.elapsed)) * 5;
      this.score += bonus;
      if (bonus) this.message(`Plate complete! Time bonus +${bonus}.`);
    } else if (this.elapsed < this.scene.par) {
      const bonus = Math.round((this.scene.par - this.elapsed) * 3);
      this.score += bonus;
      this.message(`Plate complete! Speed bonus +${bonus}.`);
    }
    sfx.win();
    this.launchConfetti();
    this.syncHud();
    setTimeout(() => this.hooks.onWin(this.result(true)), 1150);
  }
  lose() {
    this.state = 'lost';
    sfx.lose();
    this.syncHud();
    this.hooks.onLose(this.result(false));
  }

  // ---- input -------------------------------------------------------------
  bindInput() {
    const panelPoint = (ev, canvas) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((ev.clientX - rect.left) / rect.width) * 588,
        y: ((ev.clientY - rect.top) / rect.height) * 441,
      };
    };
    for (const id of ['marks-left', 'marks-right']) {
      const canvas = $(id);
      canvas.addEventListener('pointerdown', (ev) => {
        sfx.unlock();
        const p = panelPoint(ev, canvas);
        this.markAt(p.x, p.y);
      });
      canvas.addEventListener('pointermove', (ev) => {
        if (this.lensOn && id === 'marks-right') this.moveLens(ev);
      });
    }
    document.addEventListener('keydown', (ev) => {
      if (this.state !== 'playing') return;
      const step = ev.shiftKey ? 4 : 16;
      const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
      if (moves[ev.key]) {
        this.reticle.shown = true;
        this.reticle.x = Math.min(580, Math.max(8, this.reticle.x + moves[ev.key][0]));
        this.reticle.y = Math.min(433, Math.max(8, this.reticle.y + moves[ev.key][1]));
        ev.preventDefault();
      } else if (ev.key === 'Enter' || ev.key === ' ') {
        if (this.reticle.shown) { this.markAt(this.reticle.x, this.reticle.y); ev.preventDefault(); }
      }
    });
  }
  toggleLens() {
    this.lensOn = !this.lensOn;
    $('lens').hidden = !this.lensOn;
    $('btn-lens').textContent = this.lensOn ? 'Magnifier: on' : 'Magnifier ';
    if (this.lensOn) {
      const kbd = document.createElement('kbd');
      kbd.textContent = 'M';
      $('btn-lens').appendChild(kbd);
    }
    return this.lensOn;
  }
  moveLens(ev) {
    const frame = $('panel-right').parentElement.getBoundingClientRect();
    const lens = $('lens');
    const lx = ev.clientX - frame.left;
    const ly = ev.clientY - frame.top;
    lens.style.left = `${lx - 90}px`;
    lens.style.top = `${ly - 90}px`;
    const ctx = lens.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.clearRect(0, 0, 180, 180);
    ctx.drawImage($('panel-right'), lx - 45, ly - 45, 90, 90, 0, 0, 180, 180);
    ctx.strokeStyle = 'rgba(214,69,51,.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(90, 70); ctx.lineTo(90, 110);
    ctx.moveTo(70, 90); ctx.lineTo(110, 90);
    ctx.stroke();
  }

  // ---- rendering loop ----------------------------------------------------
  launchConfetti() {
    const cols = ['#d64533', '#e0aa3e', '#1f7a72', '#f2a7c3', '#5d8aa8', '#f7f2df'];
    this.confetti = Array.from({ length: 170 }, (_, i) => ({
      x: Math.random() * 1280, y: -30 - Math.random() * 260,
      vx: (Math.random() - 0.5) * 90, vy: 130 + Math.random() * 190,
      w: 6 + Math.random() * 7, h: 9 + Math.random() * 9,
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 9,
      col: cols[i % cols.length],
    }));
  }
  loop(now) {
    const dt = Math.min(0.05, (now - this.lastTick) / 1000);
    this.lastTick = now;
    if (this.state === 'playing' && !this.frozen) {
      this.elapsed += dt;
      this.syncTime();
      if (this.mode === 'timed' && this.elapsed >= this.timeLimit) {
        this.elapsed = this.timeLimit;
        this.lose();
      }
    }
    if (this.scene) {
      this.drawMarks(this.marksL, now);
      this.drawMarks(this.marksR, now);
    }
    this.drawConfetti(dt);
    requestAnimationFrame((t) => this.loop(t));
  }
  drawMarks(ctx, now) {
    ctx.clearRect(0, 0, 588, 441);
    for (const diff of this.diffs) {
      if (!this.found.has(diff.id)) continue;
      const pulse = 1 + Math.sin(now / 420 + diff.x) * 0.035;
      ctx.strokeStyle = '#d64533';
      ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * 0.82 * pulse, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,248,230,.92)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * 0.82 * pulse + 4.5, 0, Math.PI * 2); ctx.stroke();
      const bx = diff.x + diff.r * 0.58;
      const by = diff.y - diff.r * 0.58;
      ctx.fillStyle = '#1f7a72';
      ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff8e6'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx - 5, by);
      ctx.lineTo(bx - 1.5, by + 4);
      ctx.lineTo(bx + 5.5, by - 4.5);
      ctx.stroke();
    }
    for (const burst of this.bursts) {
      const age = (now - burst.born) / 620;
      if (age >= 1) continue;
      ctx.strokeStyle = `rgba(224,170,62,${1 - age})`;
      ctx.lineWidth = 5 * (1 - age) + 1;
      ctx.beginPath(); ctx.arc(burst.x, burst.y, burst.r * (0.5 + age * 1.15), 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + age;
        const rr = burst.r * (0.7 + age * 0.9);
        ctx.fillStyle = `rgba(255,214,110,${1 - age})`;
        ctx.beginPath();
        ctx.arc(burst.x + Math.cos(a) * rr, burst.y + Math.sin(a) * rr, 3.4 * (1 - age) + 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    this.bursts = this.bursts.filter((b) => now - b.born < 620);
    for (const wrong of this.wrongMarks) {
      const age = (now - wrong.born) / 750;
      if (age >= 1) continue;
      ctx.strokeStyle = `rgba(214,69,51,${1 - age})`;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      const s = 13;
      ctx.beginPath();
      ctx.moveTo(wrong.x - s, wrong.y - s); ctx.lineTo(wrong.x + s, wrong.y + s);
      ctx.moveTo(wrong.x + s, wrong.y - s); ctx.lineTo(wrong.x - s, wrong.y + s);
      ctx.stroke();
    }
    this.wrongMarks = this.wrongMarks.filter((w) => now - w.born < 750);
    if (this.hintPulse && now < this.hintPulse.until) {
      const { x, y, r } = this.hintPulse;
      for (let i = 0; i < 3; i++) {
        const phase = ((now / 700) + i / 3) % 1;
        ctx.strokeStyle = `rgba(31,122,114,${0.85 * (1 - phase)})`;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(x, y, r * (0.45 + phase * 1.05), 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = '#1f7a72';
      ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    }
    if (this.reticle.shown && this.state === 'playing') {
      const { x, y } = this.reticle;
      ctx.strokeStyle = '#1d2a3a';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ffd66e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 24, y); ctx.lineTo(x - 9, y);
      ctx.moveTo(x + 9, y); ctx.lineTo(x + 24, y);
      ctx.moveTo(x, y - 24); ctx.lineTo(x, y - 9);
      ctx.moveTo(x, y + 9); ctx.lineTo(x, y + 24);
      ctx.stroke();
    }
  }
  drawConfetti(dt) {
    const ctx = this.confettiCtx;
    ctx.clearRect(0, 0, 1280, 720);
    if (!this.confetti.length) return;
    for (const p of this.confetti) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
      p.rot += p.vr * dt;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.col;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    this.confetti = this.confetti.filter((p) => p.y < 760);
  }
}
export { fmtTime };
