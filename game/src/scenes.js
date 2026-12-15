// The atlas: twelve plates, each with its planted differences.
import { SCENES_1 } from './scenes1.js';
import { SCENES_2 } from './scenes2.js';
import { SCENES_3 } from './scenes3.js';
import { makeRng, hashString } from './rng.js';

export const SCENES = [...SCENES_1, ...SCENES_2, ...SCENES_3];
export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
export const DIFF_KINDS = ['missing', 'added', 'repainted', 'resized', 'moved', 'pattern'];

// Paint one plate. `active` is the set of difference ids to apply (empty for
// the original, the chosen set for the double). Decorative randomness is
// seeded by scene id so both panels share every star, bubble and leaf.
export function paintScene(ctx, scene, active) {
  ctx.save();
  ctx.clearRect(0, 0, 588, 441);
  scene.paint(ctx, active, makeRng(hashString(`twinlens-${scene.id}`)));
  ctx.restore();
}
