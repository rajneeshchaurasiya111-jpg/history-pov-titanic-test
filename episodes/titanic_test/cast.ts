// titanic_test · THE CAST (data only, Node-safe for checks.ts): real kit/character Style3 + Face specs!
// Strict 1912 Third-Class Steerage Dress Lock per attached Production Bible PDF:
//  - Protagonist (Age 19): charcoal herringbone heavy wool coat, damp shoulders, cream collarless shirt, brown corduroy waist, scuffed boots.
//  - Tommy (Age 8, size 0.72): oversized faded navy knit sweater with rolled sleeves, brown tweed flat-cap, patched shorts, thick stockings.
import type { Style3 } from "../../kit/character/build";
import type { Face } from "../../kit/character/skeleton";

const SKIN = "#FBF3EA";
const SHADE: [number, number, number] = [0.83, 0.80, 0.92]; // cool lilac shadow (no muddy sepia)
const BASE = {
  stripeA: "#3D424D",
  stripeB: "#E0D7C5",
  bandana: "#3D424D",
  dots: "#E0D7C5",
  skin: SKIN,
  skinShade: SHADE,
};

export interface TitanicCastDef {
  id: "protagonist" | "tommy";
  label: string;
  style: Style3;
  baseFace: Face;
  hasFlatCap?: boolean;
}

/** You (Protagonist, Age 19, G-Deck Steerage): heavy charcoal wool coat, damp shoulders, cream cotton shirt, dark brown waist/trousers tone. */
export const PROTAGONIST: TitanicCastDef = {
  id: "protagonist",
  label: "You (Age 19 · Steerage)",
  style: {
    ...BASE,
    width: 1.03,
    seed: 1912,
    size: 1.0,
    clothes: [
      { t: "plain", color: "#3D424D" },                                             // charcoal heavy herringbone wool coat
      { t: "band", s0: 0.94, s1: 1.28, color: "#282E3A" },                          // damp darkened shoulders from sea air/coal mist
      { t: "open", s0: 0.36, s1: 1.28, a0: 0.14, a1: 0.36, inner: "#E0D7C5" },      // wrinkled cream collarless cotton shirt
      { t: "band", s0: 0.0, s1: 0.24, color: "#3A2D24" },                           // dark brown corduroy trouser top hem
      { t: "band", s0: 0.22, s1: 0.31, color: "#261B15" },                          // worn leather belt
      { t: "buttons", ang: 0.44, s0: 0.42, s1: 0.88, n: 3, r: 0.036, color: "#23252C" },
      { t: "buttons", ang: -0.44, s0: 0.42, s1: 0.88, n: 3, r: 0.036, color: "#23252C" },
    ],
    coatTail: { color: "#363B45", lining: "#22262E", length: 0.66 },
    hat: null,
    hair: { color: "#2B1F1A", theta: 0.88, amp: 0.08, spikes: 7, tufts: 6, vol: 0.055 },
  },
  baseFace: {
    eyes: "moon",
    lid: 0.56,
    mouth: "line",
    brows: { ang: -0.14, height: 0.01 },
    eyesY: 0.02,
  },
};

/** Tommy (Age 8, Immigrant Child): oversized faded navy knit sweater with thick rolled cuff feel, brown tweed flat-cap, patched wool shorts. */
export const TOMMY: TitanicCastDef = {
  id: "tommy",
  label: "Tommy (Age 8 · Steerage)",
  style: {
    ...BASE,
    width: 0.96,
    seed: 808,
    size: 0.72, // authentic 8-year-old child proportion beside age-19 protagonist!
    clothes: [
      { t: "plain", color: "#33486B" },                                             // oversized faded navy hand-me-down knit sweater
      { t: "band", s0: 0.98, s1: 1.24, color: "#3D557C" },                          // chunky knit shoulder rib band
      { t: "band", s0: 0.28, s1: 0.42, color: "#283956" },                          // thick knit bottom hem
      { t: "panel", s0: 0.46, s1: 0.72, a: 0.28, color: "#4D5F7D" },                // subtle knit patch / pocket weave
      { t: "band", s0: 0.0, s1: 0.26, color: "#3B342E" },                           // patched brown wool shorts hem
      { t: "ribs", s0: 0.48, s1: 0.88, n: 4, color: "#263652" },                    // heavy knit folds
    ],
    hat: null, // custom 3D brown tweed flat-cap attached in character_extras.ts!
    hair: { color: "#4A3426", theta: 0.96, amp: 0.06, spikes: 6, tufts: 2, vol: 0.03 },
  },
  baseFace: {
    eyes: "big",
    mouth: "line",
    brows: { ang: 0.16, height: 0.035 },
    eyesY: 0.025,
    look: [0, 0.05],
  },
  hasFlatCap: true,
};

/** 6+ distinct expressive faces per character (used across the 16 beats + CharacterSheet16x9!). */
export const PROTAGONIST_FACES: Record<string, Face> = {
  shockO: { eyes: "O", mouth: "o", mouthOpen: 0.9, mouthScale: 1.12, brows: { ang: 0.24, height: 0.065 }, eyesY: 0.012 },
  disoriented: { eyes: "moon", lid: 0.42, mouth: "wavy", mouthScale: 0.95, brows: { ang: 0.18, height: 0.04 }, eyesY: 0.025 },
  observant: { eyes: "moon", lid: 0.62, mouth: "line", mouthTilt: -0.02, brows: { ang: -0.1, height: 0.01 }, eyesY: 0.02 },
  focus: { eyes: "moon", lid: 0.54, mouth: "line", mouthTilt: -0.05, brows: { ang: -0.22, height: -0.01 }, eyesY: 0.022 },
  coinIntrigue: { eyes: "O", mouth: "smirk", mouthTilt: -0.08, brows: { ang: -0.14, height: 0.028 }, eyesY: 0.018 },
  iqScan: { eyes: "ring", mouth: "smirk", mouthTilt: -0.06, brows: { ang: -0.24, height: 0.015 }, eyesY: 0.018 },
};

export const TOMMY_FACES: Record<string, Face> = {
  wideAwake: { eyes: "big", mouth: "o", mouthOpen: 0.25, brows: { ang: 0.16, height: 0.045 }, eyesY: 0.022, look: [0, 0] },
  timidWhisper: { eyes: "big", mouth: "wavy", mouthScale: 0.85, brows: { ang: 0.24, height: 0.05 }, eyesY: 0.024, look: [-0.15, -0.05] },
  shyHopeful: { eyes: "big", mouth: "smile", mouthScale: 0.92, brows: { ang: 0.14, height: 0.035 }, eyesY: 0.022, look: [-0.1, -0.08] },
  shivering: { eyes: "O", mouth: "wavy", mouthScale: 1.0, brows: { ang: 0.26, height: 0.048 }, eyesY: 0.026 },
  aweToy: { eyes: "big", mouth: "smile", mouthScale: 0.86, brows: { ang: 0.1, height: 0.03 }, eyesY: 0.028, look: [0.05, 0.45] },
  blinkMid: { eyes: "big", blink: 0.96, mouth: "smile", mouthScale: 0.78, brows: { ang: 0.14, height: 0.03 }, eyesY: 0.025 },
};
