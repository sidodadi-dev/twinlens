// Progress + achievements, kept in localStorage on this device only.
const KEY = 'twinlens-save-v1';

export const ACHIEVEMENTS = [
  { id: 'first-find', name: 'First Ring', desc: 'Find your first difference.' },
  { id: 'first-plate', name: 'Plate Cleared', desc: 'Finish any plate completely.' },
  { id: 'flawless', name: 'Steady Hand', desc: 'Finish a plate with no wrong clicks.' },
  { id: 'no-hints', name: 'Unaided Eye', desc: 'Finish a plate without using a hint.' },
  { id: 'streak-5', name: 'Hot Streak', desc: 'Reach a ×5 streak multiplier.' },
  { id: 'speed-60', name: 'Swift Cartographer', desc: 'Clear a plate in under 60 seconds.' },
  { id: 'three-stars', name: 'Gilded Plate', desc: 'Earn 3 stars on any plate.' },
  { id: 'half-atlas', name: 'Half the Atlas', desc: 'Clear 6 different plates.' },
  { id: 'full-atlas', name: 'Master of Doubles', desc: 'Clear all 12 plates.' },
  { id: 'all-stars', name: 'The Gilded Atlas', desc: 'Earn 3 stars on every plate.' },
  { id: 'century', name: 'One Hundred Rings', desc: 'Find 100 differences in total.' },
  { id: 'daily', name: 'Daily Double', desc: 'Clear a Daily Double plate.' },
  { id: 'timed-win', name: 'Against the Clock', desc: 'Win a Timed plate.' },
  { id: 'zen-master', name: 'Zen Master', desc: 'Clear 3 plates in Zen mode.' },
];

function blankSave() {
  return {
    stars: {}, bestScore: {}, cleared: {}, unlocked: 1,
    achievements: {}, totalFound: 0, zenClears: 0, dailyCleared: '',
    music: false, sound: true,
  };
}
export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return Object.assign(blankSave(), JSON.parse(raw));
  } catch { /* storage unavailable: play without saving */ }
  return blankSave();
}
export function storeSave(save) {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* ignore */ }
}
// Returns the ids of achievements newly earned by this result.
export function recordResult(save, r) {
  const fresh = [];
  const grant = (id) => {
    if (!save.achievements[id]) { save.achievements[id] = true; fresh.push(id); }
  };
  if (save.totalFound >= 1) grant('first-find');
  if (save.totalFound >= 100) grant('century');
  if (!r.won) return fresh;
  save.cleared[r.sceneId] = true;
  save.stars[r.sceneId] = Math.max(save.stars[r.sceneId] || 0, r.stars);
  save.bestScore[r.sceneId] = Math.max(save.bestScore[r.sceneId] || 0, r.score);
  if (r.mode === 'campaign') save.unlocked = Math.max(save.unlocked, r.sceneIndex + 2);
  grant('first-plate');
  if (r.mistakes === 0) grant('flawless');
  if (r.hintsUsed === 0) grant('no-hints');
  if (r.bestStreak >= 5) grant('streak-5');
  if (r.seconds < 60) grant('speed-60');
  if (r.stars >= 3) grant('three-stars');
  const clearedCount = Object.keys(save.cleared).length;
  if (clearedCount >= 6) grant('half-atlas');
  if (clearedCount >= 12) grant('full-atlas');
  if (Object.values(save.stars).filter((s) => s >= 3).length >= 12) grant('all-stars');
  if (r.mode === 'daily') { grant('daily'); save.dailyCleared = r.dayKey || ''; }
  if (r.mode === 'timed') grant('timed-win');
  if (r.mode === 'zen') { save.zenClears++; if (save.zenClears >= 3) grant('zen-master'); }
  return fresh;
}
export function grantFindAchievements(save, streak) {
  const fresh = [];
  const grant = (id) => {
    if (!save.achievements[id]) { save.achievements[id] = true; fresh.push(id); }
  };
  grant('first-find');
  if (save.totalFound >= 100) grant('century');
  if (streak >= 5) grant('streak-5');
  return fresh;
}
