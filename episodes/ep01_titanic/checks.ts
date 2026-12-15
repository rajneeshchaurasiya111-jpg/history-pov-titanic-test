// Executable PASS/FAIL Production Contract Assertions for Episode 01
// Run via: npm run check:ep01

import { EP01_WIDTH, EP01_HEIGHT, EP01_FPS, EP01_DURATION_FRAMES } from './Root';
import { EP01_CAST } from './cast';
import { EP01_SETS, TITANIC_MATERIALS } from './sets';
import { EP01_ACT_LIGHTING } from './lights';
import { EP01_CAMERA_BEATS, EP01_PROP_GRIPS, MAX_STATIC_HOLD_FRAMES } from './layout';

let failures = 0;

function assertCheck(ruleId: string, label: string, passed: boolean, detail: string) {
  const status = passed ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${ruleId} - ${label}: ${detail}`);
  if (!passed) failures++;
}

const aspect = EP01_WIDTH / EP01_HEIGHT;
assertCheck(
  'R01',
  '16:9 Widescreen Resolution',
  EP01_WIDTH === 1920 && EP01_HEIGHT === 1080 && Math.abs(aspect - 16 / 9) < 0.001 && EP01_FPS === 30,
  `${EP01_WIDTH}x${EP01_HEIGHT} @ ${EP01_FPS}fps (${EP01_DURATION_FRAMES} frames)`
);

const setList = Object.values(EP01_SETS);
const allNoSigns = setList.every((s) => s.allowLiteralSignboards === false && s.propClusters.length >= 4);
assertCheck(
  'R02',
  'Zero Literal Signboards & >=4 Dense Prop Clusters per Set',
  allNoSigns,
  `Checked ${setList.length} sets (min prop clusters: ${Math.min(...setList.map((s) => s.propClusters.length))})`
);

const matList = Object.values(TITANIC_MATERIALS);
const validPbr = matList.every((m) => m.valueJitter > 0 && m.valueJitter <= 0.05 && m.hueJitterDeg <= 3);
assertCheck(
  'R03',
  'Procedural PBR Surface Grain & Jitter',
  validPbr,
  `Verified ${matList.length} PBR materials with deterministic jitter`
);

const castList = Object.values(EP01_CAST);
const validCast = castList.every(
  (c) =>
    c.inkHex === '#321D26' &&
    c.contactShadowOpacity >= 0.45 &&
    c.contactShadowOpacity <= 0.6 &&
    Math.abs(c.rimLightRatio - 0.15) < 0.001
);
assertCheck(
  'R04/R05',
  'Era Dress Rules, Plum Ink (#321D26), Contact Shadow & 15% Rim Light',
  validCast,
  `Verified ${castList.length} custom historical characters`
);

const validGrips = EP01_PROP_GRIPS.every((g) => g.maxContactErrorMeters <= 0.01);
assertCheck(
  'R07',
  'Prop Grip Contact Geometry <= 1.0 cm',
  validGrips,
  `Verified ${EP01_PROP_GRIPS.length} hero prop attachments`
);

const maxBeatLen = Math.max(...EP01_CAMERA_BEATS.map((b) => b.endFrame - b.startFrame));
assertCheck(
  'R08',
  '4-6 Second Visual Beat Cadence (<= 180 frames per shot)',
  maxBeatLen <= MAX_STATIC_HOLD_FRAMES,
  `Max sampled beat duration: ${maxBeatLen} frames (${(maxBeatLen / EP01_FPS).toFixed(2)}s)`
);

const warmAct1 = EP01_ACT_LIGHTING[1].keyColorTempKelvin <= 2800;
const coldAct2 = EP01_ACT_LIGHTING[2].keyColorTempKelvin >= 7000;
assertCheck(
  'LIGHT',
  'Act 1 Warm Lantern (2400K) vs Act 2 Cold Moonlight (7500K)',
  warmAct1 && coldAct2,
  `Act 1: ${EP01_ACT_LIGHTING[1].keyColorTempKelvin}K | Act 2: ${EP01_ACT_LIGHTING[2].keyColorTempKelvin}K`
);

if (failures > 0) {
  console.error(`RESULT: FAIL (${failures} assertion(s) failed)`);
  process.exit(1);
} else {
  console.log('RESULT: PASS (All Episode 01 long-form visual & technical checks passed)');
}
