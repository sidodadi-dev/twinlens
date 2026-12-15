// Boot + screens: title with four modes, the atlas level grid, how-to,
// achievements, pause, win/lose cards, and screenshot/test hooks.
import { SCENES, TOTAL_DIFFS, paintScene } from './scenes.js';
import { TwinlensGame, fmtTime } from './game.js';
import { loadSave, storeSave, recordResult, ACHIEVEMENTS } from './save.js';
import { sfx, setMusic } from './audio.js';
import { makeRng, dailySeed } from './rng.js';

const $ = (id) => document.getElementById(id);
const save = loadSave();
if (!save.sound) sfx.toggle();
let musicOn = false;
let pendingMode = 'campaign';
let lastResult = null;

const game = new TwinlensGame(save, {
  onWin: (result) => showWin(result),
  onLose: (result) => showLose(result),
  onToast: (text) => toast(text),
});

const SCREENS = ['screen-title', 'screen-levels', 'screen-how', 'screen-ach',
  'screen-pause', 'screen-win', 'screen-lose'];
function showScreen(id) {
  for (const s of SCREENS) $(s).hidden = s !== id;
}
function hideScreens() {
  for (const s of SCREENS) $(s).hidden = true;
}
let toastTimer = null;
function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

function dailySceneIndex() {
  return Math.floor(makeRng(dailySeed())() * SCENES.length);
}
function refreshTitle() {
  $('lede-count').textContent = `${TOTAL_DIFFS} differences`;
  const cleared = Object.keys(save.cleared).length;
  const stars = Object.values(save.stars).reduce((a, b) => a + b, 0);
  $('title-progress').textContent = cleared
    ? `Atlas progress: ${cleared}/12 plates cleared · ${stars}/36 stars · ${save.totalFound} differences found`
    : 'A fresh atlas awaits its first rings.';
  const got = ACHIEVEMENTS.filter((a) => save.achievements[a.id]).length;
  $('ach-count').textContent = `(${got}/${ACHIEVEMENTS.length})`;
  const daily = SCENES[dailySceneIndex()];
  const now = new Date();
  const key = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  $('daily-desc').textContent = save.dailyCleared === key
    ? `Today: ${daily.name} — cleared. Play it again?`
    : `Today: ${daily.name}, seeded for ${now.toLocaleDateString()}`;
}

function openLevels(mode) {
  pendingMode = mode;
  const titles = {
    campaign: ['The Atlas', 'Clear a plate to unlock the next. Earn up to 3 stars each.'],
    timed: ['Timed Plates', 'Every plate against the clock. Wrong clicks cost 5 seconds.'],
    zen: ['Zen Plates', 'Any plate, no timer, no penalty.'],
  };
  $('levels-title').textContent = titles[mode][0];
  $('levels-sub').textContent = titles[mode][1];
  const grid = $('level-grid');
  grid.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const locked = mode === 'campaign' && i + 1 > save.unlocked;
    const btn = document.createElement('button');
    btn.className = 'level';
    btn.disabled = locked;
    const thumb = document.createElement('canvas');
    thumb.width = 294;
    thumb.height = 184;
    const tctx = thumb.getContext('2d');
    tctx.scale(0.5, 0.417);
    paintScene(tctx, scene, new Set());
    if (locked) {
      tctx.fillStyle = 'rgba(29,42,58,.55)';
      tctx.fillRect(0, 0, 588, 441);
    }
    btn.appendChild(thumb);
    const meta = document.createElement('div');
    meta.className = 'lv-meta';
    const stars = save.stars[scene.id] || 0;
    meta.innerHTML = `<span class="lv-name">${i + 1}. ${scene.name}</span>
      <span class="lv-sub"><span>${locked ? 'Locked — clear the plate before' : `${scene.diffs.length} differences`}</span>
      <span class="lv-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span></span>`;
    btn.appendChild(meta);
    btn.addEventListener('click', () => {
      sfx.unlock(); sfx.click();
      hideScreens();
      game.start({ mode, sceneIndex: i });
    });
    grid.appendChild(btn);
  });
  showScreen('screen-levels');
}

function openAchievements() {
  const got = ACHIEVEMENTS.filter((a) => save.achievements[a.id]).length;
  $('ach-sub').textContent = `${got} of ${ACHIEVEMENTS.length} earned`;
  const grid = $('ach-grid');
  grid.innerHTML = '';
  for (const ach of ACHIEVEMENTS) {
    const div = document.createElement('div');
    div.className = `ach${save.achievements[ach.id] ? ' got' : ''}`;
    div.innerHTML = `<div class="ach-name">${ach.name}</div><div class="ach-desc">${ach.desc}</div>`;
    grid.appendChild(div);
  }
  showScreen('screen-ach');
}

function showWin(result) {
  lastResult = result;
  const fresh = recordResult(save, result);
  storeSave(save);
  $('win-title').textContent = `${result.sceneName} — complete!`;
  $('win-stars').innerHTML = [1, 2, 3]
    .map((n) => `<span class="${n <= result.stars ? 'on' : ''}">★</span>`).join('');
  const rows = [
    ['Differences found', `${result.found} / ${result.total}`],
    ['Score', result.score],
    ['Time', fmtTime(result.seconds)],
    ['Best streak', `×${result.bestStreak}`],
    ['Wrong clicks', result.mistakes],
    ['Hints used', result.hintsUsed],
  ];
  $('win-stats').innerHTML = rows
    .map(([k, v]) => `<span class="ws-k">${k}</span><span class="ws-v">${v}</span>`).join('');
  const achBox = $('win-ach');
  if (fresh.length) {
    achBox.hidden = false;
    achBox.textContent = `Achievement${fresh.length > 1 ? 's' : ''} unlocked: ${
      fresh.map((id) => ACHIEVEMENTS.find((a) => a.id === id).name).join(' · ')}`;
  } else {
    achBox.hidden = true;
  }
  $('btn-win-next').hidden = result.sceneIndex >= SCENES.length - 1 || result.mode === 'daily';
  showScreen('screen-win');
  refreshTitle();
}
function showLose(result) {
  lastResult = result;
  recordResult(save, result);
  storeSave(save);
  $('lose-sub').textContent =
    `You found ${result.found} of ${result.total} on ${result.sceneName}. The rest stay hiding — for now.`;
  showScreen('screen-lose');
}
function backToTitle() {
  game.state = 'idle';
  refreshTitle();
  showScreen('screen-title');
}

// ---- wiring ---------------------------------------------------------------
document.querySelectorAll('.mode').forEach((btn) => {
  btn.addEventListener('click', () => {
    sfx.unlock(); sfx.click();
    const mode = btn.dataset.mode;
    if (mode === 'daily') {
      hideScreens();
      game.start({ mode, sceneIndex: dailySceneIndex() });
    } else {
      openLevels(mode);
    }
  });
});
document.querySelectorAll('[data-back]').forEach((btn) => {
  btn.addEventListener('click', () => { sfx.click(); backToTitle(); });
});
$('btn-how').addEventListener('click', () => { sfx.click(); showScreen('screen-how'); });
$('btn-ach').addEventListener('click', () => { sfx.click(); openAchievements(); });
$('btn-hint').addEventListener('click', () => game.useHint());
$('btn-lens').addEventListener('click', () => { sfx.click(); game.toggleLens(); });
$('btn-restart').addEventListener('click', () => { sfx.click(); hideScreens(); game.restart(); });
$('btn-pause').addEventListener('click', () => {
  if (game.pause()) showScreen('screen-pause');
});
$('btn-resume').addEventListener('click', () => { hideScreens(); game.resume(); });
$('btn-pause-restart').addEventListener('click', () => { hideScreens(); game.restart(); });
$('btn-pause-menu').addEventListener('click', backToTitle);
$('btn-menu').addEventListener('click', backToTitle);
$('btn-win-menu').addEventListener('click', backToTitle);
$('btn-lose-menu').addEventListener('click', backToTitle);
$('btn-win-replay').addEventListener('click', () => {
  hideScreens();
  game.start({ mode: lastResult.mode, sceneIndex: lastResult.sceneIndex });
});
$('btn-lose-retry').addEventListener('click', () => {
  hideScreens();
  game.start({ mode: lastResult.mode, sceneIndex: lastResult.sceneIndex });
});
$('btn-win-next').addEventListener('click', () => {
  hideScreens();
  game.start({ mode: lastResult.mode, sceneIndex: Math.min(SCENES.length - 1, lastResult.sceneIndex + 1) });
});
$('btn-music').addEventListener('click', () => {
  sfx.unlock();
  musicOn = setMusic(!musicOn);
  save.music = musicOn;
  storeSave(save);
  $('btn-music').textContent = `Music: ${musicOn ? 'on' : 'off'}`;
});
$('btn-sound').addEventListener('click', () => {
  const on = sfx.toggle();
  save.sound = on;
  storeSave(save);
  $('btn-sound').textContent = `Sound: ${on ? 'on' : 'off'}`;
});
document.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (key === 'h') game.useHint();
  else if (key === 'm') game.toggleLens();
  else if (key === 'r' && game.scene) { hideScreens(); game.restart(); }
  else if (key === 'p') {
    if (game.state === 'playing' && game.pause()) showScreen('screen-pause');
    else if (game.state === 'paused') { hideScreens(); game.resume(); }
  } else if (key === 'escape') backToTitle();
});

// ---- boot, screenshot poses, self-test --------------------------------------
refreshTitle();
$('btn-sound').textContent = `Sound: ${sfx.enabled ? 'on' : 'off'}`;
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot === 'cover') {
  hideScreens();
  game.start({ mode: 'campaign', sceneIndex: 9, frozen: true,
    preFoundIds: ['loaf-gone', 'cake-color', 'window-cat-gone', 'bakery-door'] });
  game.message('Found: the window cat slipped away. +300 (streak ×3) — 7 still hiding.');
} else if (shot === 'play') {
  hideScreens();
  game.start({ mode: 'timed', sceneIndex: 0, preFound: 3, frozen: true });
  game.elapsed = 62;
  game.syncHud();
  game.hintPulse = { x: game.diffs[5].x, y: game.diffs[5].y, r: game.diffs[5].r, until: performance.now() + 60000 };
  game.message('Hint: something added is pulsing. (2 hints left)');
  game.hintsLeft = 2;
  game.syncHud();
} else if (shot === 'levels') {
  save.unlocked = 12;
  openLevels('campaign');
  game.start({ mode: 'campaign', sceneIndex: 4, preFound: 2, frozen: true });
  openLevels('campaign');
} else if (shot === 'win') {
  hideScreens();
  game.start({ mode: 'campaign', sceneIndex: 4, frozen: true });
  for (const diff of game.diffs) game.found.add(diff.id);
  game.score = 2450; game.streak = 6; game.bestStreak = 6; game.elapsed = 83;
  game.state = 'won';
  game.syncHud();
  game.launchConfetti();
  showWin(game.result(true));
} else {
  game.start({ mode: 'campaign', sceneIndex: 0, preFound: 2, frozen: true });
  showScreen('screen-title');
}
if (params.get('test') === '1') {
  const report = { scenes: SCENES.length, diffs: TOTAL_DIFFS, achievements: ACHIEVEMENTS.length };
  hideScreens();
  game.start({ mode: 'campaign', sceneIndex: 0 });
  const first = game.diffs[0];
  report.markCorrect = game.markAt(first.x, first.y);
  report.foundAfterCorrect = game.found.size;
  let empty = null;
  outer: for (let y = 20; y < 441; y += 14) {
    for (let x = 20; x < 588; x += 14) {
      if (game.diffs.every((d) => Math.hypot(x - d.x, y - d.y) > d.r + 6)) { empty = { x, y }; break outer; }
    }
  }
  const scoreBefore = game.score;
  report.markWrong = game.markAt(empty.x, empty.y);
  report.wrongPenalty = scoreBefore - game.score;
  report.mistakes = game.mistakes;
  report.hintWorks = game.useHint();
  report.hintsLeft = game.hintsLeft;
  for (const diff of game.diffs) {
    if (!game.found.has(diff.id)) game.markAt(diff.x, diff.y);
  }
  report.finalState = game.state;
  report.remaining = game.remaining;
  report.stars = game.starsFor();
  window.__twinlensTest = report;
  document.title = `TEST ${JSON.stringify(report)}`;
  $('message').textContent = `TEST ${JSON.stringify(report)}`;
}
if (params.get('test') === 'all') {
  // Fairness audit: every planted difference must visibly change pixels
  // inside its own ring when applied alone.
  const off = document.createElement('canvas');
  off.width = 588; off.height = 441;
  const octx = off.getContext('2d', { willReadFrequently: true });
  const weak = [];
  let checked = 0;
  for (const scene of SCENES) {
    paintScene(octx, scene, new Set());
    const base = octx.getImageData(0, 0, 588, 441).data;
    for (const diff of scene.diffs) {
      paintScene(octx, scene, new Set([diff.id]));
      const alt = octx.getImageData(0, 0, 588, 441).data;
      let changed = 0;
      const x0 = Math.max(0, Math.floor(diff.x - diff.r));
      const x1 = Math.min(587, Math.ceil(diff.x + diff.r));
      const y0 = Math.max(0, Math.floor(diff.y - diff.r));
      const y1 = Math.min(440, Math.ceil(diff.y + diff.r));
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const i = (y * 588 + x) * 4;
          if (Math.abs(base[i] - alt[i]) + Math.abs(base[i + 1] - alt[i + 1]) +
              Math.abs(base[i + 2] - alt[i + 2]) > 60) changed++;
        }
      }
      checked++;
      if (changed < 120) weak.push(`${scene.id}/${diff.id}:${changed}`);
    }
  }
  const audit = { checked, weak };
  window.__twinlensAudit = audit;
  document.title = `AUDIT ${JSON.stringify(audit)}`;
}
window.__twinlens = { game, SCENES, TOTAL_DIFFS };
