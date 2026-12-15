// titanic_test · PURE 16:9 TIMELINE & CAMERA PATH (16 continuous beats, 0 uncovered frames, <= 170 f each).
// Pure deterministic math only — zero DOM imports, safe for Node checks.ts!
import { clamp, mix, smooth } from "../../kit/character/motion";
import type { TitanicPlace } from "./lights_titanic";

export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;
export const FRAMES = 2250; // 75.0 s exact
export const D_SCALE = 0.5;

export interface ShotSpec {
  id: string;
  label: string;
  a: number;
  b: number; // inclusive
  place: TitanicPlace;
  spoken: string;
  hero?: boolean;
}

export const SHOTS: ShotSpec[] = [
  { id: "B01", label: "Watch Macro", a: 0, b: 129, place: "museum", spoken: "You are nineteen years old, your lungs are burning from coal dust,", hero: true },
  { id: "B02", label: "Snap Crisis", a: 130, b: 259, place: "cutaway", spoken: "and in thirty-seven minutes, the biggest ship on Earth is going to snap in half." },
  { id: "B03", label: "Museum Hall", a: 260, b: 409, place: "museum", spoken: "One second you were standing inside a quiet museum staring at a rusted pocket watch." },
  { id: "B04", label: "29 Boilers", a: 410, b: 539, place: "boiler", spoken: "The wooden bunk began humming with the roar of twenty-nine coal-fired boilers." },
  { id: "B05", label: "Wake & Boots", a: 540, b: 699, place: "cabin", spoken: "You look down at your rough wool trousers, scuffed leather boots, swaying cabin." },
  { id: "B06", label: "G-Deck Wide", a: 700, b: 829, place: "cabin", spoken: "You are in the lower decks of the RMS Titanic.", hero: true },
  { id: "B07", label: "Apr 14 Plate", a: 830, b: 969, place: "cabin", spoken: "The brass calendar plate bolted beside the washbasin reads April 14, 1912." },
  { id: "B08", label: "OTS Tommy", a: 970, b: 1109, place: "cabin", spoken: "On the lower bunk three feet away, a skinny eight-year-old boy is wide awake," },
  { id: "B09", label: "Toy Boat ECU", a: 1110, b: 1229, place: "cabin", spoken: "nervously spinning the wheels on a hand-carved wooden toy boat." },
  { id: "B10", label: "Can't Sleep", a: 1230, b: 1349, place: "cabin", spoken: "\"Can't sleep either?\" he whispers." },
  { id: "B11", label: "Tommy Hope", a: 1350, b: 1499, place: "cabin", spoken: "\"My name's Tommy. My dad's waiting for us in New York.\"" },
  { id: "B12", label: "Notched Coin", a: 1500, b: 1649, place: "cabin", spoken: "You pull out a crooked brass coin with a small notch filed into its edge." },
  { id: "B13", label: "Coin Flip ECU", a: 1650, b: 1789, place: "cabin", spoken: "You flip it once. Something inside your skull clicks open." },
  { id: "B14", label: "IQ Scan Eyes", a: 1790, b: 1949, place: "cabin", spoken: "Your brain calculates. Air pressure, steel rivet stress..." },
  { id: "B15", label: "16-Comp Hull", a: 1950, b: 2119, place: "cutaway", spoken: "...water temperature outside the hull, blueprints of every deck above.", hero: true },
  { id: "B16", label: "Decks Finale", a: 2120, b: 2249, place: "cabin", spoken: "(Hold: every deck above your head -> Act 1C)" },
];

export const CUTS: number[] = SHOTS.slice(1).map((s) => s.a);

/** Key representative still frame for every beat (for the GitHub Actions parallel contact sheet!). */
export const CONTACT_SHEET_STILLS = SHOTS.map((s) => ({
  id: s.id,
  label: s.label,
  frame: Math.floor((s.a + s.b) / 2),
  hero: !!s.hero,
  spoken: s.spoken,
}));

export function shotAt(frame: number): ShotSpec {
  const F = clamp(Math.floor(frame), 0, FRAMES - 1);
  for (const s of SHOTS) if (F >= s.a && F <= s.b) return s;
  return SHOTS[SHOTS.length - 1];
}

export interface CamState {
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
  roll: number;
}

const lerp3 = (a: [number, number, number], b: [number, number, number], t: number): [number, number, number] => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
  mix(a[2], b[2], t),
];

/** Pure local camera coordinates (relative to active set origin PLACE_X[place]). Continuous subtle motion on every beat! */
export function camLocal(frame: number): CamState {
  const F = clamp(Math.floor(frame), 0, FRAMES - 1);
  const sh = shotAt(F);
  const u = smooth((F - sh.a) / Math.max(1, sh.b - sh.a));
  const lin = (F - sh.a) / Math.max(1, sh.b - sh.a);

  switch (sh.id) {
    case "B01": // Museum pocket watch macro orbit-out (watch raised cleanly onto velvet cushion!)
      return { pos: lerp3([-0.22, 1.56, 0.68], [0.24, 1.62, 0.94], u), target: [0.0, 1.33, 0.05], fov: mix(36, 40, u), roll: mix(-2, 1, u) };
    case "B02": // Cutaway Dutch-tilt crisis fracture pull-back
      return { pos: lerp3([1.8, 0.9, 6.2], [3.6, 1.65, 11.2], u), target: [0.8, 0.65, 0.0], fov: mix(44, 48, u), roll: mix(-12, -8, u) };
    case "B03": // Quiet museum medium parallax past vitrine edge
      return { pos: lerp3([-2.15, 1.55, 2.75], [-1.35, 1.52, 3.15], u), target: [-0.45, 1.22, 0.12], fov: 44, roll: 0 };
    case "B04": // 29 Scotch boilers low-angle push down glowing grate corridor
      return { pos: lerp3([-0.4, 1.28, 6.2], [0.25, 1.52, 1.5], lin), target: [0.0, 1.62, -7.5], fov: mix(52, 48, u), roll: mix(-3, 2, u) };
    case "B05": // Cabin wake look-down onto damp coat & scuffed boots
      return { pos: lerp3([-0.08, 1.42, 0.95], [0.18, 1.58, 1.68], u), target: [-0.95, 0.72, -0.25], fov: mix(46, 50, u), roll: mix(3, -1, u) };
    case "B06": // Wide G-deck cabin reveal past overhead steam pipes
      return { pos: lerp3([-0.25, 1.68, 2.1], [0.32, 1.62, 1.98], u), target: [0.0, 1.18, -0.85], fov: 56, roll: mix(-1.8, 1.8, lin) };
    case "B07": // Macro ECU porcelain washbasin + bolted "APRIL 14, 1912" brass plate
      return { pos: lerp3([0.12, 1.24, -0.78], [0.68, 1.28, -1.06], u), target: [0.66, 1.16, -2.14], fov: mix(38, 34, u), roll: 0 };
    case "B08": // OTS past Protagonist outer shoulder (left 20% rule-of-thirds!) onto Tommy right third
      return { pos: lerp3([-0.92, 1.46, 0.34], [-0.74, 1.40, 0.24], u), target: [1.10, 1.06, -0.26], fov: 48, roll: 0 };
    case "B09": // Macro low-angle glide onto Tommy's wheeled wooden toy boat
      return { pos: lerp3([0.46, 0.76, 0.78], [0.68, 0.82, 0.56], u), target: [1.08, 0.69, 0.05], fov: 36, roll: mix(-2, 0, u) };
    case "B10": // Tommy timid whisper 3/4 CU (>1.6m / >19 deg crisp cut from B09 macro!)
      return { pos: lerp3([-0.82, 1.32, 0.96], [-0.28, 1.20, 0.74], u), target: [1.08, 1.12, -0.28], fov: 40, roll: 0 };
    case "B11": // Tommy shy hopeful full-face + flat-cap + toy boat push-in CU (>26 deg cut from B10!)
      return { pos: lerp3([0.62, 1.18, 1.12], [0.76, 1.14, 0.84], u), target: [1.08, 1.04, -0.26], fov: mix(44, 40, u), roll: 0 };
    case "B12": // Protagonist reaches for crooked notched brass coin
      return { pos: lerp3([0.08, 1.36, 1.15], [-0.18, 1.38, 0.92], u), target: [-0.95, 1.14, -0.05], fov: 44, roll: 0 };
    case "B13": // Spinning notched brass coin centered ECU + cyan pulse ring!
      return { pos: lerp3([-0.55, 1.46, 1.18], [-0.62, 1.48, 0.92], u), target: [-0.78, 1.44, 0.34], fov: mix(42, 38, u), roll: mix(-3, 3, u) };
    case "B14": // Protagonist IQ Awakening glowing #00E5FF eye-glint + FULL cabin HUD card visible!
      return { pos: lerp3([0.28, 1.46, 1.18], [0.02, 1.44, 0.88], u), target: [-0.95, 1.38, -0.26], fov: mix(50, 44, u), roll: mix(2, -2, u) };
    case "B15": // Full 3D Titanic 16-compartment blueprint cutaway hero orbital sweep!
      return {
        pos: [mix(-4.6, 5.2, lin), mix(2.2, 3.1, u), mix(11.4, 9.6, u)],
        target: [0.0, 0.72, 0.0],
        fov: 45,
        roll: mix(-2, 2, u),
      };
    case "B16": // Dramatic finale wide pull-back: warm cabin + glowing Titanic decks above!
    default:
      return { pos: lerp3([-0.15, 1.55, 2.35], [0.42, 2.25, 5.25], u), target: [0.0, 1.72, -0.45], fov: mix(52, 56, u), roll: 0 };
  }
}

/** Synced caption cards built from exact user test script words (hard-cut subtitles at bottom safe area!). */
export interface CaptionCard { a: number; b: number; text: string }

const LINES: { a: number; b: number; text: string }[] = [
  { a: 0, b: 129, text: "You are nineteen years old, your lungs are burning from coal dust," },
  { a: 130, b: 259, text: "and in thirty-seven minutes, the biggest ship on Earth is going to snap in half." },
  { a: 260, b: 409, text: "You don't remember falling asleep. One second you were standing inside a quiet museum, staring at a rusted pocket watch." },
  { a: 410, b: 539, text: "The next second, the wooden bunk began humming with the roar of twenty-nine coal-fired boilers." },
  { a: 540, b: 699, text: "You look down at your rough wool trousers, scuffed leather boots, and the narrow cabin swaying in the dark." },
  { a: 700, b: 829, text: "You are in the lower decks of the RMS Titanic." },
  { a: 830, b: 969, text: "And the brass calendar plate bolted beside the washbasin reads April 14, 1912." },
  { a: 970, b: 1109, text: "On the lower bunk three feet away, a skinny eight-year-old boy in a ragged cap is wide awake," },
  { a: 1110, b: 1229, text: "nervously spinning the wheels on a hand-carved wooden toy boat." },
  { a: 1230, b: 1349, text: "\"Can't sleep either?\" he whispers." },
  { a: 1350, b: 1499, text: "\"My name's Tommy. My dad's waiting for us in New York.\"" },
  { a: 1500, b: 1649, text: "Before you can answer, you pull out a crooked brass coin with a small notch filed into its edge." },
  { a: 1650, b: 1789, text: "You flip it once. As it spins in mid-air, something inside your skull clicks open." },
  { a: 1790, b: 1949, text: "Your brain doesn't just think. It calculates. Air pressure, steel rivet stress," },
  { a: 1950, b: 2119, text: "water temperature outside the hull, the exact architectural blueprints of every deck above your head." },
  { a: 2120, b: 2249, text: "RMS TITANIC · APRIL 14, 1912 · T-00:37:00" },
];

export const CAPTION_CARDS: CaptionCard[] = LINES;
