// titanic_full · 32 KEY SCENES SPANNING FULL 12:06 (725.81s = 21,774f @ 30fps) -> 2 COMPACT 4x4 CONTACT SHEETS!
// Sheet 1 (S01-S16): Act 1 & Act 2 (0:00 -> 6:15) | Sheet 2 (S17-S32): Act 3 & Act 4 (6:15 -> 12:06).
// Borderless pop-up text ONLY (0 box fills, 0 borders, <= 2 callouts, <= 6 words, clear of faces!).
import type { CharRenderOpts } from "./character_v4";
import type { FullPlace } from "./sets_full";

export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;
export const TOTAL_FRAMES = 21774; // odds1 (297.48s) + odds2 (141.48s) + odds3 (286.85s) = 725.81s!
export const CHUNK_FRAMES = 300;   // 10-sec patch-render chunks => 73 independent chunks!

export interface PopupCallout {
  text: string;
  x: number; // % 0..100
  y: number; // % 0..100
  dotX?: number;
  dotY?: number;
  color?: string;
}

export interface SceneChar extends CharRenderOpts {
  x: number;
  y: number;
  z: number;
  height?: number;
}

export interface SceneKey {
  id: string;
  sheet: 1 | 2;
  tSec: number;
  label: string;
  place: FullPlace;
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
  roll?: number;
  dofPx?: number; // 0 = sharp wide, 4..8 = reference-style soft BG LensBlur on CU/OTS!
  wireframe?: boolean;
  chars: SceneChar[];
  popups: PopupCallout[];
  subtitle: string;
  quoted?: boolean;
}

export const KEY_SCENES: SceneKey[] = [
  // ==================== SHEET 1: ACT 1 & ACT 2 (S01–S16) ====================
  {
    id: "S01", sheet: 1, tSec: 8, label: "Museum Watch Macro", place: "museum",
    pos: [-0.26, 1.56, 0.72], target: [0, 1.33, 0.05], fov: 38, dofPx: 4,
    chars: [], popups: [{ text: "STOPPED 02:20 AM", x: 64, y: 26, dotX: 54, dotY: 46, color: "#00E5FF" }],
    subtitle: "Staring at a rusted pocket watch recovered from the North Atlantic.",
  },
  {
    id: "S02", sheet: 1, tSec: 22, label: "29 Boiler Rumble", place: "boiler",
    pos: [-0.45, 1.48, 5.2], target: [0, 1.65, -7.0], fov: 50, roll: -3,
    chars: [], popups: [{ text: "29 BOILERS · 215 PSI", x: 62, y: 18, color: "#FFAE52" }],
    subtitle: "The wooden bunk began humming with the roar of twenty-nine coal-fired boilers.",
  },
  {
    id: "S03", sheet: 1, tSec: 36, label: "G-Deck Wake (Safe Bunk)", place: "cabin",
    pos: [0.15, 1.58, 2.05], target: [0, 1.16, -0.6], fov: 56,
    chars: [
      { id: "protagonist", x: -0.82, y: 0.0, z: -0.22, height: 1.52, expr: "shock_wide", handR: "open_shock", handL: "open_shock", prop: "none" },
      { id: "tommy", x: 0.88, y: 0.16, z: -0.28, height: 1.48, expr: "timid_fear", handR: "grip", prop: "toy_boat" },
    ],
    popups: [{ text: "G-DECK STEERAGE", x: 38, y: 16, color: "#00E5FF" }],
    subtitle: "You are in the lower decks of the RMS Titanic.",
  },
  {
    id: "S04", sheet: 1, tSec: 46, label: "April 14, 1912 Plate", place: "cabin",
    pos: [0.32, 1.26, -0.82], target: [0.68, 1.18, -2.14], fov: 36, dofPx: 3,
    chars: [], popups: [{ text: "APRIL 14, 1912", x: 16, y: 24, dotX: 52, dotY: 44, color: "#FFD078" }],
    subtitle: "The brass calendar plate bolted beside the washbasin reads April 14, 1912.",
  },
  {
    id: "S05", sheet: 1, tSec: 58, label: "Tommy Toy Boat ECU", place: "cabin",
    pos: [0.58, 0.86, 0.78], target: [1.16, 0.66, 0.06], fov: 36, dofPx: 5,
    chars: [], popups: [],
    subtitle: "Nervously spinning the wheels on a hand-carved wooden toy boat.",
  },
  {
    id: "S06", sheet: 1, tSec: 70, label: "Tommy Whisper CU (DOF)", place: "cabin",
    pos: [0.22, 1.14, 0.92], target: [0.88, 1.04, -0.28], fov: 40, dofPx: 6, quoted: true,
    chars: [{ id: "tommy", x: 0.88, y: 0.16, z: -0.28, height: 1.48, expr: "shy_hopeful", viseme: "O", blush: 0.6, handR: "grip", prop: "toy_boat" }],
    popups: [], subtitle: "\"Can't sleep either?\" he whispers. \"My name's Tommy.\"",
  },
  {
    id: "S07", sheet: 1, tSec: 88, label: "Notched Coin Flip ECU", place: "cabin",
    pos: [-0.22, 1.44, 1.25], target: [-0.62, 1.38, 0.34], fov: 36, dofPx: 5,
    chars: [{ id: "protagonist", x: -0.82, y: 0.0, z: -0.22, height: 1.52, expr: "calculating_smirk", handR: "point", prop: "coin" }],
    popups: [{ text: "NOTCHED BRASS COIN", x: 60, y: 26, dotX: 46, dotY: 46, color: "#FFD078" }],
    subtitle: "You flip your crooked brass coin. Something inside your skull clicks open.",
  },
  {
    id: "S08", sheet: 1, tSec: 106, label: "IQ Scan (#00E5FF Eyes)", place: "cabin",
    pos: [0.32, 1.38, 1.05], target: [-0.76, 1.30, -0.22], fov: 44, dofPx: 6, wireframe: true,
    chars: [{ id: "protagonist", x: -0.82, y: 0.0, z: -0.22, height: 1.52, expr: "iq_scan_cyan", handR: "relaxed", handL: "relaxed" }],
    popups: [
      { text: "101.8 kPa AIR", x: 64, y: 28, color: "#00E5FF" },
      { text: "28°F HULL", x: 64, y: 42, color: "#00E5FF" },
    ],
    subtitle: "Your brain doesn't just think. It calculates. Infinite IQ.",
  },
  {
    id: "S09", sheet: 1, tSec: 128, label: "11:03 PM Clock & Gate", place: "corridor",
    pos: [0.35, 1.58, 1.65], target: [-0.35, 1.52, -2.5], fov: 48,
    chars: [{ id: "protagonist", x: -0.82, y: 0.0, z: -0.6, expr: "determined_jaw", handR: "grip", prop: "wrench" }],
    popups: [{ text: "11:03 PM · T-37 MIN", x: 62, y: 18, color: "#FF6868" }],
    subtitle: "First: 11:03 PM. Third Class trapped behind locked steel gates.",
  },
  {
    id: "S10", sheet: 1, tSec: 162, label: "Steward Miller Clues", place: "corridor",
    pos: [-0.15, 1.32, 0.65], target: [0.42, 1.24, -1.9], fov: 44, dofPx: 4, quoted: true,
    chars: [
      { id: "miller", x: 0.45, y: 0.0, z: -1.9, expr: "panic_sweat", panicFlush: 0.4, viseme: "tense", handR: "grip", prop: "baton_keys" },
      { id: "protagonist", x: -0.78, y: 0.0, z: -0.5, expr: "calculating_smirk", handR: "point", prop: "none" },
    ],
    popups: [
      { text: "SILVER POLISH CUFFS", x: 63, y: 40, color: "#00E5FF" },
      { text: "SOUP LADLE IN BOOT", x: 63, y: 68, color: "#FF6868" },
    ],
    subtitle: "\"You didn't wipe the silver polish off your cuffs, Mr. Miller.\"",
  },
  {
    id: "S11", sheet: 1, tSec: 215, label: "Boat Deck (Real Ocean!)", place: "boat_deck",
    pos: [1.8, 1.65, 3.8], target: [0.5, 1.25, -4.5], fov: 52,
    chars: [{ id: "protagonist", x: 0.35, y: 0.0, z: -1.2, expr: "analytical_narrow", handR: "relaxed" }],
    popups: [{ text: "11:16 PM · 22 KNOTS", x: 60, y: 18, color: "#00E5FF" }],
    subtitle: "The Atlantic Ocean stretches out like black obsidian glass.",
  },
  {
    id: "S12", sheet: 1, tSec: 245, label: "Bridge: Smith & Murdoch", place: "bridge",
    pos: [0.45, 1.52, 2.25], target: [0.1, 1.32, -1.6], fov: 52,
    chars: [
      { id: "smith", x: -0.35, y: 0.0, z: -1.6, expr: "doubt_brow", handR: "relaxed" },
      { id: "murdoch", x: 0.85, y: 0.0, z: -1.5, expr: "urgent_command", handR: "point" },
      { id: "protagonist", x: -1.25, y: 0.0, z: -0.8, expr: "determined_jaw", handR: "point" },
    ],
    popups: [{ text: "21 MIN TO IMPACT", x: 60, y: 16, color: "#FF6868" }],
    subtitle: "\"You're going to strike a blue iceberg in twenty-one minutes.\"",
  },
  {
    id: "S13", sheet: 1, tSec: 280, label: "Chalk Turbine Diagram", place: "bridge",
    pos: [-0.62, 1.78, -0.15], target: [-0.65, 0.96, -0.95], fov: 44, dofPx: 3,
    chars: [], popups: [{ text: "HEAD-ON: 2 COMP.", x: 64, y: 24, color: "#00E5FF" }],
    subtitle: "Reversing the center turbine kills water flow over the rudder.",
  },
  {
    id: "S14", sheet: 1, tSec: 318, label: "Lightoller Grabs Collar", place: "bridge",
    pos: [0.15, 1.48, 1.45], target: [-0.5, 1.36, -1.2], fov: 44, dofPx: 5, quoted: true,
    chars: [
      { id: "lightoller", x: -0.18, y: 0.0, z: -1.15, expr: "urgent_command", viseme: "A", handR: "grip" },
      { id: "protagonist", x: -0.95, y: 0.0, z: -1.0, expr: "shock_wide", handR: "open_shock", handL: "open_shock" },
    ],
    popups: [], subtitle: "\"He's a lunatic from steerage, Captain! Lock him in the brig!\"",
  },
  {
    id: "S15", sheet: 1, tSec: 345, label: "11:40 PM · 6 Comp. Breach", place: "stern",
    pos: [1.8, 1.85, 8.2], target: [0.4, 0.85, -3.5], fov: 46, roll: -8,
    chars: [], popups: [{ text: "11:40 PM · 6 BREACHED", x: 58, y: 18, color: "#FF5252" }],
    subtitle: "Six compartments just tore open to the freezing sea.",
  },
  {
    id: "S16", sheet: 1, tSec: 370, label: "Brig Cell + Steam Jet", place: "brig",
    pos: [0.15, 1.48, 1.95], target: [0.05, 1.25, -0.75], fov: 50,
    chars: [{ id: "protagonist", x: -0.45, y: 0.36, z: 0.15, expr: "analytical_narrow", handR: "grip", prop: "wrench" }],
    popups: [{ text: "THERMAL SHOCK", x: 60, y: 22, color: "#00E5FF" }],
    subtitle: "Pressurized boiler steam heats the cast-iron latch. Panic burns oxygen.",
  },

  // ==================== SHEET 2: ACT 3 & ACT 4 (S17–S32) ====================
  {
    id: "S17", sheet: 2, tSec: 405, label: "Latch Snaps (28°F Water)", place: "brig",
    pos: [-0.25, 1.38, 1.45], target: [0.2, 1.2, -0.75], fov: 44, roll: 5, dofPx: 4,
    chars: [{ id: "protagonist", x: -0.42, y: 0.36, z: 0.1, expr: "determined_jaw", handR: "grip", prop: "bucket" }],
    popups: [{ text: "28°F SEAWATER", x: 62, y: 28, color: "#00E5FF" }],
    subtitle: "With a sharp metallic crack, the brittle iron latch snaps in half.",
  },
  {
    id: "S18", sheet: 2, tSec: 432, label: "Flooded Corridor Sprint", place: "corridor",
    pos: [0.18, 1.42, 1.85], target: [-0.1, 1.3, -2.5], fov: 52, roll: -6,
    chars: [{ id: "protagonist", x: -0.1, y: 0.0, z: -0.8, walkPhase: 1.2, expr: "panic_sweat", handR: "grip", prop: "wrench" }],
    popups: [{ text: "E-DECK STAIRS", x: 62, y: 20, color: "#FFAE52" }],
    subtitle: "Waist-deep ice water slams into your chest. Sprint upward.",
  },
  {
    id: "S19", sheet: 2, tSec: 460, label: "12:45 AM Lounge + Tommy", place: "lounge",
    pos: [-0.45, 1.52, 2.25], target: [0.6, 1.05, -1.6], fov: 50, roll: -8,
    chars: [
      { id: "tommy", x: 0.72, y: 0.38, z: -1.6, expr: "shiver_cold", blush: 0.4, handR: "grip", prop: "toy_boat" },
      { id: "protagonist", x: -0.42, y: 0.06, z: -0.8, expr: "relief_exhale", handR: "point" },
    ],
    popups: [{ text: "12:45 AM", x: 14, y: 16, color: "#00E5FF" }],
    subtitle: "\"You came back,\" he whispers. \"Told you I would.\"",
  },
  {
    id: "S20", sheet: 2, tSec: 488, label: "Crew Galley Escape", place: "corridor",
    pos: [0.35, 1.38, 1.55], target: [-0.35, 1.26, -2.2], fov: 48, roll: -5,
    chars: [
      { id: "protagonist", x: -0.25, y: 0.0, z: -0.8, walkPhase: 2.1, expr: "urgent_command", handR: "relaxed" },
      { id: "tommy", x: 0.48, y: 0.0, z: -0.95, walkPhase: 1.7, expr: "timid_fear", handR: "grip", prop: "toy_boat" },
    ],
    popups: [], subtitle: "Your mental blueprint guides you through the unguarded crew galley stair.",
  },
  {
    id: "S21", sheet: 2, tSec: 515, label: "1:45 AM Distress Rockets", place: "collapsible",
    pos: [0.6, 1.65, 4.4], target: [-0.2, 2.2, -2.8], fov: 54, roll: -10,
    chars: [
      { id: "protagonist", x: -0.55, y: 0.1, z: 0.2, expr: "awe_wonder", handR: "relaxed" },
      { id: "tommy", x: 0.35, y: -0.06, z: 0.0, expr: "shock_wide", handR: "open_shock" },
    ],
    popups: [{ text: "1:45 AM · BOW GONE", x: 58, y: 18, color: "#FF5252" }],
    subtitle: "Distress rockets explode overhead across the tilted Boat Deck.",
  },
  {
    id: "S22", sheet: 2, tSec: 540, label: "Fur-Coat Man Shoves", place: "collapsible",
    pos: [-0.2, 1.48, 3.1], target: [0.45, 1.15, -0.5], fov: 48, roll: -12,
    chars: [
      { id: "fur_man", x: -0.15, y: 0.03, z: -0.5, expr: "urgent_command", handR: "point" },
      { id: "tommy", x: 0.78, y: -0.14, z: -0.15, expr: "shock_wide", panicFlush: 0.5, handR: "open_shock", handL: "open_shock" },
    ],
    popups: [], subtitle: "A massive man in a fur coat shoves past, knocking Tommy flat!",
  },
  {
    id: "S23", sheet: 2, tSec: 560, label: "Frayed Rope & Funnel", place: "collapsible",
    pos: [0.85, 1.72, 3.85], target: [-0.6, 2.45, -2.5], fov: 52, roll: -11,
    chars: [{ id: "protagonist", x: 0.2, y: -0.04, z: 0.4, expr: "iq_scan_cyan", handR: "point" }],
    popups: [
      { text: "12 SEC TO SNAP", x: 60, y: 20, color: "#FF5252" },
      { text: "40-TON FUNNEL", x: 14, y: 24, color: "#FFAE52" },
    ],
    subtitle: "Three thin hemp strands left under a forty-ton leaning iron funnel.",
  },
  {
    id: "S24", sheet: 2, tSec: 580, label: "Lifting Tommy Into Boat", place: "collapsible",
    pos: [0.35, 1.55, 2.8], target: [1.05, 1.38, -1.2], fov: 46, roll: -8,
    chars: [
      { id: "protagonist", x: 0.28, y: -0.05, z: -0.8, expr: "determined_jaw", handR: "point" },
      { id: "tommy", x: 1.35, y: 1.05, z: -1.35, expr: "timid_fear", handR: "grip", prop: "toy_boat" },
    ],
    popups: [{ text: "LAST EMPTY SEAT", x: 16, y: 22, color: "#00E5FF" }],
    subtitle: "You lift Tommy into the last seat and step back onto the sinking deck.",
  },
  {
    id: "S25", sheet: 2, tSec: 600, label: "Coin-Anvil Rope Cut!", place: "collapsible",
    pos: [-0.2, 1.48, 1.85], target: [0.35, 1.36, -0.4], fov: 42, dofPx: 5,
    chars: [{ id: "protagonist", x: 0.1, y: -0.02, z: -0.2, expr: "determined_jaw", handR: "grip", prop: "knife" }],
    popups: [{ text: "NOTCHED ANVIL CUT", x: 60, y: 26, color: "#FFD078" }],
    subtitle: "Jam the notched brass coin underneath the hemp rope and slice down.",
  },
  {
    id: "S26", sheet: 2, tSec: 618, label: "Funnel Collapse Splash!", place: "collapsible",
    pos: [1.4, 2.25, 6.2], target: [-1.1, 1.85, -3.2], fov: 56, roll: -14,
    chars: [{ id: "lowe", x: 1.55, y: 0.92, z: -1.45, expr: "shock_wide", handR: "open_shock" }],
    popups: [{ text: "3 SEC MARGIN", x: 62, y: 20, color: "#FF5252" }],
    subtitle: "The colossal forward funnel slams into the ocean yards from Tommy!",
  },
  {
    id: "S27", sheet: 2, tSec: 636, label: "2:18 AM Wardrobe Door", place: "stern",
    pos: [0.45, 1.65, 3.85], target: [0.1, 1.1, -1.8], fov: 48, roll: -6,
    chars: [{ id: "protagonist", x: -0.5, y: 0.0, z: -0.5, expr: "determined_jaw", handR: "grip", prop: "coin" }],
    popups: [{ text: "2:18 AM · BREAKUP", x: 60, y: 18, color: "#FF5252" }],
    subtitle: "Tether the buoyant mahogany wardrobe door to your wrist.",
  },
  {
    id: "S28", sheet: 2, tSec: 652, label: "Titanic Snaps in Half", place: "stern",
    pos: [-3.2, 2.6, 9.8], target: [0, 0.85, -3.5], fov: 48, roll: 6,
    chars: [], popups: [{ text: "28°F COLD-SHOCK", x: 60, y: 22, color: "#00E5FF" }],
    subtitle: "The giant stern slides silently beneath the pitch-black Atlantic.",
  },
  {
    id: "S29", sheet: 2, tSec: 672, label: "Coin SOS on Oarlock", place: "ocean",
    pos: [0.65, 1.35, 3.15], target: [0.1, 0.58, 0.0], fov: 44, dofPx: 4,
    chars: [{ id: "protagonist", x: -0.15, y: 0.08, z: 0.0, expr: "exhausted_breath", handR: "grip", prop: "coin" }],
    popups: [{ text: "SOS · · · — — — · · ·", x: 56, y: 24, color: "#00E5FF" }],
    subtitle: "Three short, three long, three short against the brass oarlock.",
  },
  {
    id: "S30", sheet: 2, tSec: 688, label: "Lifeboat 14 Rescue!", place: "ocean",
    pos: [1.2, 1.65, 2.45], target: [3.8, 1.0, -3.8], fov: 48,
    chars: [
      { id: "lowe", x: 4.1, y: 0.35, z: -4.1, expr: "determined_jaw", handR: "grip", prop: "lantern" },
      { id: "protagonist", x: -0.1, y: 0.08, z: 0.0, expr: "relief_exhale", handR: "point" },
    ],
    popups: [{ text: "LIFEBOAT 14", x: 62, y: 20, color: "#FFD078" }],
    subtitle: "Fifth Officer Harold Lowe hears the metallic SOS across the ice.",
  },
  {
    id: "S31", sheet: 2, tSec: 706, label: "Carpathia NY Sunrise!", place: "carpathia",
    pos: [0.5, 1.48, 3.2], target: [0.0, 1.25, -2.5], fov: 50,
    chars: [
      { id: "protagonist", x: -0.45, y: 0.0, z: -0.4, expr: "shy_hopeful", blush: 0.3, handR: "relaxed" },
      { id: "tommy", x: 0.25, y: 0.0, z: -0.35, expr: "shy_hopeful", blush: 0.55, handR: "grip", prop: "toy_boat" },
    ],
    popups: [{ text: "3 DAYS LATER · NY", x: 58, y: 18, color: "#FFD078" }],
    subtitle: "Carpathia steams past the Statue of Liberty into New York Harbor.",
  },
  {
    id: "S32", sheet: 2, tSec: 720, label: "Moral Dilemma Finale", place: "carpathia",
    pos: [-0.25, 1.38, 1.65], target: [-0.45, 1.22, -0.4], fov: 40, dofPx: 6,
    chars: [{ id: "protagonist", x: -0.45, y: 0.0, z: -0.4, expr: "calculating_smirk", handR: "point", prop: "coin" }],
    popups: [{ text: "SAVE TOMMY OR SEAT?", x: 56, y: 26, color: "#00E5FF" }],
    subtitle: "Would you risk everything to save Tommy, or take the seat yourself?",
  },
];

export function sceneAtFrame(frame: number): SceneKey {
  const t = frame / FPS;
  for (let i = KEY_SCENES.length - 1; i >= 0; i--) {
    if (t >= KEY_SCENES[i].tSec) return KEY_SCENES[i];
  }
  return KEY_SCENES[0];
}
