// titanic_test · PURE ACTING & LIP-SYNC (Node-safe for checks.ts!).
// Real blinks (blinkAt), smooth expression changes (faceChange), syllable lip-sync talk() ONLY on Tommy's quoted dialogue.
import { blinkAt, clamp, faceChange, mix, ramp, talk, type Word } from "../../kit/character/motion";
import type { Face, Pose3, V3 } from "../../kit/character/skeleton";
import { PROTAGONIST, PROTAGONIST_FACES, TOMMY, TOMMY_FACES, type TitanicCastDef } from "./cast";
import { shotAt } from "./layout";

export interface ActiveChar {
  def: TitanicCastDef;
  pose: Pose3;
  iqGlow?: number;
  withHandCoin?: boolean;
}

/** Syllable lip-sync timings strictly for Tommy's two quoted lines! */
const TOMMY_QUOTED_WORDS: Word[] = [
  { t: "Can't", f0: 1242, f1: 1254 },
  { t: "sleep", f0: 1255, f1: 1269 },
  { t: "either", f0: 1270, f1: 1290 },
  { t: "My", f0: 1362, f1: 1372 },
  { t: "name's", f0: 1373, f1: 1386 },
  { t: "Tommy", f0: 1387, f1: 1408 },
  { t: "My", f0: 1418, f1: 1426 },
  { t: "dad's", f0: 1427, f1: 1439 },
  { t: "waiting", f0: 1440, f1: 1456 },
  { t: "for", f0: 1457, f1: 1464 },
  { t: "us", f0: 1465, f1: 1471 },
  { t: "in", f0: 1472, f1: 1477 },
  { t: "New", f0: 1478, f1: 1485 },
  { t: "York", f0: 1486, f1: 1496 },
];

const PROT_BLINKS = [310, 615, 760, 1555, 1840, 2170];
const TOMMY_BLINKS = [1040, 1185, 1325, 1448, 2180];

/** Build Protagonist pose in Museum (standing) or G-Deck Cabin (seated on left lower bunk edge, boots planted y=0!). */
function protagonistInMuseum(F: number): ActiveChar {
  const b = Math.sin(F / 24) * 0.015;
  return {
    def: PROTAGONIST,
    pose: {
      hips: [-2.12, 1.28 + b, 1.1], // world (-1.06, 0.64, 0.55)
      turn: 1.05,
      lean: [0.06, 0.04],
      head: { turn: 0.92, tilt: 0.04 },
      footR: { p: [-2.22, 0.034, 1.24], heading: 0.95 },
      footL: { p: [-2.0, 0.034, 0.96], heading: 1.1 },
      handR: [-1.72, 1.56 + b, 0.92],
      handL: [-2.24, 1.24, 1.38],
      face: { ...PROTAGONIST_FACES.observant, blink: blinkAt(F, PROT_BLINKS) },
    },
  };
}

function protagonistInCabin(F: number, shId: string): ActiveChar {
  // Seated cleanly on left bunk edge (x = -1.10 m -> -2.20 D, bunk mattress y = 0.57 m -> hips y = 1.18 D)
  // Boots planted firmly on wooden cabin deck (y = 0.034 D -> 0.017 m)!
  const breathe = Math.sin(F / 18) * 0.018;
  const sway = Math.sin(F / 34) * 0.04;
  let face: Face = PROTAGONIST_FACES.observant;
  let lean: [number, number] = [0.05 + sway, 0.0];
  let headTurn = 1.18;
  let headTilt = 0.0;
  let handR: V3 = [-1.74, 1.28 + breathe, -0.14];
  let handL: V3 = [-1.96, 1.26, -0.82];
  let iqGlow = 0;
  let withHandCoin = false;

  if (shId === "B05") {
    face = PROTAGONIST_FACES.shockO;
    lean = [0.22, 0.05];
    headTurn = 0.85;
    headTilt = -0.06;
    handR = [-1.72, 1.18 + breathe, -0.04];
    handL = [-1.84, 1.16, -0.78];
  } else if (shId === "B06") {
    face = faceChange(PROTAGONIST_FACES.shockO, PROTAGONIST_FACES.disoriented, ramp(F, 700, 745));
    lean = [0.1, sway];
    headTurn = 0.92;
  } else if (shId === "B08") {
    face = PROTAGONIST_FACES.observant;
    headTurn = 1.48; // looking straight across aisle at Tommy!
    lean = [0.06, 0.0];
  } else if (shId === "B12") {
    const raise = ramp(F, 1515, 1595);
    face = PROTAGONIST_FACES.coinIntrigue;
    lean = [mix(0.06, 0.16, raise), 0.0];
    headTurn = 1.05;
    handR = [-1.58, mix(1.22, 2.08, raise), mix(-0.18, 0.24, raise)];
    withHandCoin = true;
  } else if (shId === "B13") {
    const flip = ramp(F, 1650, 1690);
    face = PROTAGONIST_FACES.coinIntrigue;
    lean = [0.14, 0.0];
    headTurn = 1.0;
    handR = [-1.56, mix(2.08, 2.38, flip), 0.36];
  } else if (shId === "B14") {
    face = PROTAGONIST_FACES.iqScan;
    lean = [0.04, 0.02];
    headTurn = 0.72; // sharp 3/4 analytical stare toward lens!
    headTilt = 0.03;
    iqGlow = clamp(ramp(F, 1790, 1835), 0, 1);
    handR = [-1.62, 1.56 + breathe, 0.08];
  } else if (shId === "B16") {
    face = PROTAGONIST_FACES.iqScan;
    headTurn = 0.85;
    iqGlow = 0.85;
    handR = [-1.64, 1.44 + breathe, 0.02];
  }

  return {
    def: PROTAGONIST,
    iqGlow,
    withHandCoin,
    pose: {
      hips: [-2.18, 1.18 + breathe * 0.5, -0.5],
      turn: 1.32,
      lean,
      head: { turn: headTurn, tilt: headTilt },
      // Feet firmly planted on cabin floor (y = 0.034 D -> 0.017 m!)
      footR: { p: [-1.42, 0.034, -0.28], heading: 1.25 },
      footL: { p: [-1.48, 0.034, -0.74], heading: 1.38 },
      handR,
      handL,
      face: { ...face, blink: blinkAt(F, PROT_BLINKS) },
    },
  };
}

/** Tommy seated on right lower bunk mattress (world x = 1.14 m, y_mattress = 0.57 m) with shivering & lip-sync! */
function tommyInCabin(F: number, shId: string): ActiveChar {
  const shiver = shId === "B08" || shId === "B10" ? Math.sin(F * 1.4) * 0.014 : Math.sin(F / 22) * 0.008;
  let face: Face = TOMMY_FACES.wideAwake;
  if (shId === "B09") face = TOMMY_FACES.aweToy;
  else if (shId === "B10") face = TOMMY_FACES.timidWhisper;
  else if (shId === "B11") face = faceChange(TOMMY_FACES.timidWhisper, TOMMY_FACES.shyHopeful, ramp(F, 1365, 1410));
  else if (shId === "B16") face = TOMMY_FACES.shyHopeful;

  // Apply real syllable talk() strictly on Tommy's quoted dialogue!
  const sp = talk(F, TOMMY_QUOTED_WORDS);
  const finalFace: Face = sp.talking
    ? { ...face, mouth: "talk", talk: sp.mouth, blink: blinkAt(F, TOMMY_BLINKS) }
    : { ...face, blink: blinkAt(F, TOMMY_BLINKS) };

  const spinHand = shId === "B09" ? Math.sin(F * 0.45) * 0.14 : Math.sin(F * 0.2) * 0.04;

  // Remember Tommy size = 0.72 scaled around lowest foot y=0.35 D -> hips_world ≈ 0.61 m on top of 0.57 m mattress!
  return {
    def: TOMMY,
    pose: {
      hips: [2.26 + shiver, 1.58, -0.56],
      turn: -1.42,
      lean: [-0.08 + shiver * 0.5, 0.04],
      head: { turn: shId === "B09" ? -1.1 : -1.05, tilt: shId === "B11" ? 0.06 : -0.02 },
      footR: { p: [1.88, 0.35, -0.34], heading: -1.4 },
      footL: { p: [1.92, 0.35, -0.78], heading: -1.5 },
      handR: [1.92, 1.48 + spinHand, -0.02],
      handL: [1.98, 1.42 - spinHand * 0.5, -0.34],
      face: finalFace,
    },
  };
}

/** Pure function returning all active characters for frame F. */
export function activeCast(frame: number): ActiveChar[] {
  const sh = shotAt(frame);
  if (sh.place === "museum") {
    return sh.id === "B03" ? [protagonistInMuseum(frame)] : [];
  }
  if (sh.place === "cabin") {
    if (sh.id === "B07") return []; // washbasin & calendar plate macro
    if (sh.id === "B13") return [protagonistInCabin(frame, sh.id)];
    if (sh.id === "B09" || sh.id === "B10" || sh.id === "B11") return [tommyInCabin(frame, sh.id)];
    return [protagonistInCabin(frame, sh.id), tommyInCabin(frame, sh.id)];
  }
  return [];
}
