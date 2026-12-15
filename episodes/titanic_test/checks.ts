// titanic_test · REAL STRICT AUTOMATED CHECKS (camera_check height=1080 + contacts + beat gaps + kit imports proof).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { checkCamera } from "../../checkers/camera_check";
import { checkContacts, capsuleAir, type P3, type Planted } from "../../checkers/contacts";
import { DIM, type Pose3, type V3 } from "../../kit/character/skeleton";
import { camLocal, CUTS, D_SCALE, FRAMES, HEIGHT, SHOTS, shotAt } from "./layout";
import { activeCast } from "./acting";
import { MOODS } from "./lights_titanic";
import { PROTAGONIST_FACES, TOMMY_FACES } from "./cast";
import * as THREE from "three";

const m = (p: V3): P3 => [p[0] * D_SCALE, p[1] * D_SCALE, p[2] * D_SCALE];
const ANKLE = 0.034 * D_SCALE;

// 1. REAL camera check across ALL 2250 frames at native 16:9 height = 1080!
const cam = checkCamera({
  frames: FRAMES,
  height: HEIGHT,
  shot: camLocal,
  cuts: CUTS,
  limits: {
    maxCuts: 18,
    jumpMetres: 1.5,
    jumpDegrees: 18,
    stillPx: 0.35,
    maxStillPct: 8,
    maxRoll: 20,
    maxRollStep: 2.0,
    maxFov: 72,
  },
});

// 2. REAL planted foot & clearance checks across cabin + museum shots!
const feetChecks: Planted[] = [];
for (const sh of SHOTS) {
  if (sh.id === "B03") {
    feetChecks.push({
      name: `${sh.id} protagonist museum feet`,
      from: sh.a,
      to: sh.b,
      ground: ANKLE,
      tol: 0.006,
      maxSlide: 0.003,
      foot: (f) => m(activeCast(f)[0].pose.footR.p),
    });
  } else if (sh.place === "cabin" && ["B05", "B06", "B08", "B12", "B13", "B14", "B16"].includes(sh.id)) {
    feetChecks.push({
      name: `${sh.id} protagonist cabin boot`,
      from: sh.a,
      to: sh.b,
      ground: ANKLE,
      tol: 0.006,
      maxSlide: 0.003,
      foot: (f) => m(activeCast(f)[0].pose.footR.p),
    });
  }
}

const bodyCap = (pose: Pose3, w = 1, k = 1) => ({
  x: pose.hips[0] * D_SCALE,
  z: pose.hips[2] * D_SCALE,
  y0: pose.hips[1] * D_SCALE * k,
  y1: (pose.hips[1] + DIM.chin + 0.9) * D_SCALE * k,
  r: 0.365 * w * D_SCALE * k,
});

const con = checkContacts({
  frames: FRAMES,
  feet: feetChecks,
  clear: [
    {
      name: "cabin aisle protagonist <-> tommy",
      from: 540,
      to: 2249,
      minAir: 0.8,
      air: (f) => {
        const cs = activeCast(f);
        if (cs.length < 2) return Infinity;
        return capsuleAir(
          bodyCap(cs[0].pose, cs[0].def.style.width ?? 1, cs[0].def.style.size ?? 1),
          bodyCap(cs[1].pose, cs[1].def.style.width ?? 1, cs[1].def.style.size ?? 1)
        );
      },
    },
  ],
});

// 3. STRICT_LONGFORM_CONTRACT.md & RULES.md assertions
const ruleLines: string[] = [];
let rulesOk = true;
const assert = (ok: boolean, msg: string) => {
  if (!ok) rulesOk = false;
  ruleLines.push(`${ok ? "PASS" : "FAIL"} ${msg}`);
};

// Zero uncovered frames & every beat <= 180 f!
let uncovered = 0;
let maxBeatLen = 0;
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i];
  const dur = s.b - s.a + 1;
  maxBeatLen = Math.max(maxBeatLen, dur);
  if (i === 0 && s.a !== 0) uncovered++;
  if (i > 0 && s.a !== SHOTS[i - 1].b + 1) uncovered++;
}
if (SHOTS[SHOTS.length - 1].b !== FRAMES - 1) uncovered++;
assert(uncovered === 0, `R08 continuous beat coverage (uncovered=${uncovered})`);
assert(maxBeatLen <= 180, `R08 max beat duration=${maxBeatLen}f (<= 180f / 6.0s)`);

// Zero pure-black #000 backgrounds or fog (measure sRGB perceptual lightness >= 0.12)
const badMoods = Object.entries(MOODS).filter(([, md]) => new THREE.Color(md.bg).getHSL({ h: 0, s: 0, l: 0 }, THREE.SRGBColorSpace).l < 0.12);
assert(badMoods.length === 0, `R06 no pure-black backgrounds (bad=${badMoods.length})`);

// Expressive faces >= 6 each
assert(Object.keys(PROTAGONIST_FACES).length >= 6, `R07 protagonist expressions=${Object.keys(PROTAGONIST_FACES).length} (>=6)`);
assert(Object.keys(TOMMY_FACES).length >= 6, `R07 tommy expressions=${Object.keys(TOMMY_FACES).length} (>=6)`);

// Verify real kit/ imports & zero dummy capsuleGeometry stand-ins!
const epDir = "episodes/titanic_test";
const checkFiles = ["TitanicTest.tsx", "character_extras.ts", "props_titanic.ts", "sets_titanic.ts", "materials_titanic.ts", "CharacterSheet16x9.tsx"];
let kitImports = 0;
let dummyFound = 0;
for (const fn of checkFiles) {
  const src = readFileSync(join(epDir, fn), "utf8");
  if (src.includes("../../kit/")) kitImports++;
  if (src.toLowerCase().includes("capsulegeometry")) dummyFound++;
}
assert(kitImports >= 5, `R02 real kit/ imports=${kitImports}/${checkFiles.length} files`);
assert(dummyFound === 0, `R02 zero dummy capsuleGeometry stand-ins (found=${dummyFound})`);

// Ensure every shot returns valid cast without throwing
let shotCastOk = true;
for (let f = 0; f < FRAMES; f += 15) {
  const sh = shotAt(f);
  const cs = activeCast(f);
  if (!sh || !Array.isArray(cs)) shotCastOk = false;
}
assert(shotCastOk, "R01 all shots evaluate activeCast cleanly");

console.log([
  "CAMERA (1920x1080)", ...cam.lines,
  "", "CONTACTS", ...con.lines,
  "", "RULES", ...ruleLines,
  "", `RESULT: ${cam.pass && con.pass && rulesOk ? "PASS" : "FAIL"}`,
].join("\n"));

process.exit(cam.pass && con.pass && rulesOk ? 0 : 1);
