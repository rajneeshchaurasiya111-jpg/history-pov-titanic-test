// titanic_full · BESPOKE v4 HYBRID 2D VECTOR CHARACTER ENGINE (ZERO pirate-kit cone-tufts/bean reuse!).
// Locked User Spec:
//  - Outline / Ink: PURE JET BLACK #0D0D10 (max RGB <= 22)
//  - Hands: PURE JET BLACK #0A0A0D (max RGB <= 18)
//  - Sleeved rounded arms matching exact coat/sweater fabric + 5 articulated hand swaps!
//  - Bold thick pill-rounded eyebrows + soft coral cheek blush + red panic flush + #00E5FF IQ eye glint!
//  - Sleek swept-back layered Mastermind hair + 20 distinct actually drawn expressions!
//  - 7 unique historical Titanic roles (Protagonist, Tommy, Miller, Smith, Murdoch, Lightoller, Lowe + Fur Man)!
import * as THREE from "three";

export const INK_HEX = "#0D0D10";
export const HAND_HEX = "#0A0A0D";

export type CharId =
  | "protagonist"
  | "tommy"
  | "miller"
  | "smith"
  | "murdoch"
  | "lightoller"
  | "lowe"
  | "fur_man";

export type HandSwap = "relaxed" | "grip" | "point" | "open_shock" | "cover_mouth";

export type ExprId =
  | "neutral_calm"
  | "analytical_narrow"
  | "iq_scan_cyan"
  | "shock_wide"
  | "disoriented_wake"
  | "suspicious_side"
  | "grim_realization"
  | "calculating_smirk"
  | "urgent_command"
  | "whisper_quiet"
  | "shy_hopeful"
  | "timid_fear"
  | "shiver_cold"
  | "awe_wonder"
  | "determined_jaw"
  | "exhausted_breath"
  | "panic_sweat"
  | "relief_exhale"
  | "doubt_brow"
  | "blink_closed";

export const ALL_EXPRESSIONS: ExprId[] = [
  "neutral_calm", "analytical_narrow", "iq_scan_cyan", "shock_wide", "disoriented_wake",
  "suspicious_side", "grim_realization", "calculating_smirk", "urgent_command", "whisper_quiet",
  "shy_hopeful", "timid_fear", "shiver_cold", "awe_wonder", "determined_jaw",
  "exhausted_breath", "panic_sweat", "relief_exhale", "doubt_brow", "blink_closed",
];

export type MouthViseme = "closed" | "slight" | "A" | "O" | "E" | "tense";

export interface CharRenderOpts {
  id: CharId;
  expr: ExprId;
  handR?: HandSwap;
  handL?: HandSwap;
  viseme?: MouthViseme;
  blush?: number;        // 0..1 soft coral cheek blush
  panicFlush?: number;   // 0..1 full-head red panic flush
  lookX?: number;        // -1..1 pupil horizontal glance
  lookY?: number;        // -1..1 pupil vertical glance
  facing?: 1 | -1;       // 1 = right/front, -1 = mirrored left
  prop?: "none" | "coin" | "wrench" | "toy_boat" | "baton_keys" | "lantern" | "chalk" | "knife" | "bucket";
  wetness?: number;      // 0..1 damp dark coat shading
  walkPhase?: number;    // radians for leg stride swing
}

interface PaletteSpec {
  coat: string;
  coatDark: string;
  sleeve: string;
  shirt: string;
  trousers: string;
  boots: string;
  hair: string;
  hairHi: string;
  skin: string;
  skinShade: string;
  size: number;
  headScale: number;
  shoulderW: number;
}

export const CHAR_PALETTES: Record<CharId, PaletteSpec> = {
  protagonist: {
    coat: "#393E4A", coatDark: "#242934", sleeve: "#363B47", shirt: "#E2DAC8",
    trousers: "#3B2E25", boots: "#1B1512", hair: "#1A1618", hairHi: "#3D3A47",
    skin: "#FBF5EC", skinShade: "#DCE1EC", size: 1.0, headScale: 1.0, shoulderW: 1.0,
  },
  tommy: {
    coat: "#32496E", coatDark: "#233552", sleeve: "#344C72", shirt: "#BFC7D1",
    trousers: "#3A332D", boots: "#231914", hair: "#473326", hairHi: "#6B4F3B",
    skin: "#FCF6EE", skinShade: "#DFDFE9", size: 0.72, headScale: 1.12, shoulderW: 0.88,
  },
  miller: {
    coat: "#1B2840", coatDark: "#121C2E", sleeve: "#1D2C45", shirt: "#EDEAE2",
    trousers: "#161D2B", boots: "#141214", hair: "#2B221F", hairHi: "#4A3B36",
    skin: "#F4E5D6", skinShade: "#D5C8C4", size: 1.08, headScale: 0.96, shoulderW: 1.18,
  },
  smith: {
    coat: "#182438", coatDark: "#0F1726", sleeve: "#19263B", shirt: "#F4F1EA",
    trousers: "#141C2B", boots: "#111012", hair: "#DDE2E8", hairHi: "#F6F8FB",
    skin: "#F2DDD0", skinShade: "#D2BFC0", size: 1.03, headScale: 0.99, shoulderW: 1.12,
  },
  murdoch: {
    coat: "#1A273D", coatDark: "#111B2B", sleeve: "#1B2940", shirt: "#F0ECE2",
    trousers: "#151D2C", boots: "#111012", hair: "#2C221E", hairHi: "#4E3F39",
    skin: "#F7E6D8", skinShade: "#D4C6C8", size: 1.02, headScale: 0.98, shoulderW: 1.06,
  },
  lightoller: {
    coat: "#1B2942", coatDark: "#121C2F", sleeve: "#1D2B44", shirt: "#F0ECE2",
    trousers: "#161F30", boots: "#111012", hair: "#3A2B20", hairHi: "#5B4434",
    skin: "#F7E9DE", skinShade: "#D6C9CE", size: 1.01, headScale: 0.97, shoulderW: 1.03,
  },
  lowe: {
    coat: "#223047", coatDark: "#162033", sleeve: "#25344D", shirt: "#E5E0D6",
    trousers: "#1A2130", boots: "#121114", hair: "#332822", hairHi: "#57473E",
    skin: "#F5E4D6", skinShade: "#D2C4CA", size: 1.02, headScale: 0.98, shoulderW: 1.05,
  },
  fur_man: {
    coat: "#4A3122", coatDark: "#301E14", sleeve: "#4E3424", shirt: "#F0E9DA",
    trousers: "#2A2422", boots: "#161210", hair: "#2A2220", hairHi: "#4B3D39",
    skin: "#F3D9CA", skinShade: "#CEB7B2", size: 1.12, headScale: 0.95, shoulderW: 1.32,
  },
};

function drawPillBrow(ctx: CanvasRenderingContext2D, cx: number, cy: number, len: number, thick: number, angle: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.fillStyle = INK_HEX;
  ctx.beginPath();
  ctx.roundRect(-len / 2, -thick / 2, len, thick, thick / 2);
  ctx.fill();
  ctx.restore();
}

function drawHand(ctx: CanvasRenderingContext2D, x: number, y: number, swap: HandSwap, side: 1 | -1, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(side * scale, scale);
  ctx.fillStyle = HAND_HEX;
  ctx.strokeStyle = INK_HEX;
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  if (swap === "open_shock") {
    // 5-finger articulated panic palm (reference ref_motion_expr_4x3.jpg frame 12!)
    ctx.beginPath();
    ctx.ellipse(0, 6, 17, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    const fingers = [[-16, -8, -0.55, 22], [-8, -14, -0.22, 26], [1, -16, 0.04, 28], [10, -13, 0.3, 25], [18, -3, 0.85, 19]];
    for (const [fx, fy, ang, fl] of fingers) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.roundRect(-5, -fl, 10, fl + 8, 5);
      ctx.fill();
      ctx.restore();
    }
  } else if (swap === "point") {
    ctx.beginPath(); ctx.ellipse(0, 2, 16, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-5, -34, 10, 32, 5); ctx.fill();
    ctx.beginPath(); ctx.roundRect(10, -6, 14, 9, 4.5); ctx.fill();
  } else if (swap === "grip") {
    ctx.beginPath(); ctx.roundRect(-17, -15, 34, 30, 13); ctx.fill();
    ctx.strokeStyle = "#3B3E48"; ctx.lineWidth = 2.5;
    for (const gx of [-6, 3, 11]) { ctx.beginPath(); ctx.moveTo(gx, -8); ctx.lineTo(gx, 8); ctx.stroke(); }
  } else if (swap === "cover_mouth") {
    ctx.beginPath(); ctx.ellipse(0, 0, 19, 15, -0.2, 0, Math.PI * 2); ctx.fill();
  } else {
    // relaxed articulated mitten with thumb!
    ctx.beginPath(); ctx.ellipse(0, 0, 16, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(14, -4, 7, 11, 0.45, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawSleeveArm(
  ctx: CanvasRenderingContext2D,
  sx: number, sy: number, ex: number, ey: number, wx: number, wy: number,
  color: string, width: number, polishCuff = false
) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  // Outer jet-black ink stroke (#0D0D10)
  ctx.strokeStyle = INK_HEX;
  ctx.lineWidth = width + 14;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(ex, ey, wx, wy); ctx.stroke();
  // Inner sleeve fabric fill
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(ex, ey, wx, wy); ctx.stroke();
  // Chalky white silver-polish residue on Steward Miller's cuffs!
  if (polishCuff) {
    ctx.fillStyle = "rgba(235, 240, 244, 0.85)";
    ctx.beginPath(); ctx.ellipse(wx, wy - 4, width * 0.56, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#F7F9FB"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(wx - 4, wy - 10, 6, 0, Math.PI); ctx.stroke();
  }
  ctx.restore();
}

function drawHandProp(ctx: CanvasRenderingContext2D, prop: CharRenderOpts["prop"], x: number, y: number) {
  if (!prop || prop === "none") return;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = INK_HEX;
  ctx.lineWidth = 4;
  if (prop === "coin") {
    ctx.fillStyle = "#D4A346";
    ctx.beginPath(); ctx.arc(0, -10, 18, 0.25, Math.PI * 2 - 0.18); ctx.lineTo(6, -16); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#7D591D"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -10, 11, 0, Math.PI * 2); ctx.stroke();
  } else if (prop === "wrench") {
    ctx.rotate(-0.65);
    ctx.fillStyle = "#6B5E58";
    ctx.beginPath(); ctx.roundRect(-8, -96, 16, 104, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -104, 22, 0.45, Math.PI * 2 - 0.45); ctx.lineTo(0, -96); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (prop === "toy_boat") {
    ctx.fillStyle = "#D8AE76";
    ctx.beginPath(); ctx.moveTo(-48, 0); ctx.lineTo(36, 0); ctx.lineTo(54, -18); ctx.lineTo(-48, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#B88A52"; ctx.fillRect(-18, -36, 22, 18); ctx.strokeRect(-18, -36, 22, 18);
    ctx.fillRect(10, -34, 12, 16); ctx.strokeRect(10, -34, 12, 16);
    for (const wx of [-26, 22]) {
      ctx.fillStyle = "#8C6338"; ctx.beginPath(); ctx.arc(wx, 6, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (prop === "lantern") {
    ctx.fillStyle = "#B88C3F"; ctx.fillRect(-14, 10, 28, 38); ctx.strokeRect(-14, 10, 28, 38);
    ctx.fillStyle = "#FFDA78"; ctx.fillRect(-9, 18, 18, 22);
    ctx.beginPath(); ctx.arc(0, 10, 10, Math.PI, 0); ctx.stroke();
  } else if (prop === "baton_keys") {
    ctx.rotate(0.2); ctx.fillStyle = "#3A281E";
    ctx.beginPath(); ctx.roundRect(-7, -75, 14, 88, 6); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#C9A652"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(14, 14, 12, 0, Math.PI * 2); ctx.stroke();
  } else if (prop === "knife") {
    ctx.rotate(-0.5); ctx.fillStyle = "#C9D3DE";
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(0, -68); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#5A3825"; ctx.fillRect(-6, 0, 12, 30); ctx.strokeRect(-6, 0, 12, 30);
  } else if (prop === "chalk") {
    ctx.fillStyle = "#F4F6FA"; ctx.fillRect(-5, -24, 10, 28); ctx.strokeRect(-5, -24, 10, 28);
  } else if (prop === "bucket") {
    ctx.fillStyle = "#6F7884";
    ctx.beginPath(); ctx.moveTo(-26, 6); ctx.lineTo(26, 6); ctx.lineTo(18, 52); ctx.lineTo(-18, 52); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3D73A6"; ctx.fillRect(-20, 8, 40, 8);
  }
  ctx.restore();
}

/** Paint a complete crisp bespoke v4 2D vector character onto a 640x960 transparent canvas! */
export function drawCharacterV4Canvas(opts: CharRenderOpts): HTMLCanvasElement {
  const p = CHAR_PALETTES[opts.id];
  const W = 640, H = 960;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  ctx.save();
  if (opts.facing === -1) { ctx.translate(W, 0); ctx.scale(-1, 1); }

  const cx = W / 2;
  const legSwing = Math.sin(opts.walkPhase ?? 0) * 26;
  const torsoTop = 365;
  const torsoBot = 675;
  const sw = 104 * p.shoulderW;

  // --- 1. BACK LEGS & SCUFFED BOOTS (with Miller's bulging left boot soup ladle!) ---
  const drawLeg = (lx: number, swing: number, ladleBulge: boolean) => {
    ctx.save();
    ctx.strokeStyle = INK_HEX;
    ctx.lineWidth = 42;
    ctx.beginPath(); ctx.moveTo(lx, torsoBot - 20); ctx.lineTo(lx + swing, 865); ctx.stroke();
    ctx.strokeStyle = p.trousers;
    ctx.lineWidth = 29;
    ctx.beginPath(); ctx.moveTo(lx, torsoBot - 20); ctx.lineTo(lx + swing, 865); ctx.stroke();

    // Boots (scuffed leather!)
    const bx = lx + swing;
    ctx.fillStyle = p.boots;
    ctx.strokeStyle = INK_HEX;
    ctx.lineWidth = 7;
    if (ladleBulge) {
      // Unnatural rigid ankle bulge on Steward Miller's left boot (hidden first-class soup ladle!)
      ctx.beginPath(); ctx.ellipse(bx + 14, 832, 26, 42, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C5CFD8"; // subtle silver ladle handle rim peeking at cuff!
      ctx.fillRect(bx + 4, 782, 16, 18); ctx.strokeRect(bx + 4, 782, 16, 18);
      ctx.fillStyle = p.boots;
    }
    ctx.beginPath();
    ctx.roundRect(bx - 22, 855, 58, 36, 14);
    ctx.fill(); ctx.stroke();
    // Mud/scuff highlight
    ctx.fillStyle = "rgba(120, 96, 72, 0.36)";
    ctx.beginPath(); ctx.ellipse(bx + 16, 882, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  drawLeg(cx - 38, -legSwing, false);
  drawLeg(cx + 38, legSwing, opts.id === "miller");

  // --- 2. TAILORED COAT / SWEATER TORSO (NO generic striped pirate bean!) ---
  ctx.save();
  ctx.fillStyle = p.coat;
  ctx.strokeStyle = INK_HEX;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(cx - sw * 0.85, torsoTop + 14);
  ctx.quadraticCurveTo(cx, torsoTop - 16, cx + sw * 0.85, torsoTop + 14);
  ctx.lineTo(cx + sw * (opts.id === "protagonist" || opts.id === "smith" ? 1.06 : 0.96), torsoBot);
  ctx.quadraticCurveTo(cx, torsoBot + 24, cx - sw * (opts.id === "protagonist" || opts.id === "smith" ? 1.06 : 0.96), torsoBot);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Damp darkened shoulders / sweater knit rib!
  ctx.fillStyle = p.coatDark;
  ctx.beginPath();
  ctx.moveTo(cx - sw * 0.84, torsoTop + 14);
  ctx.quadraticCurveTo(cx, torsoTop - 14, cx + sw * 0.84, torsoTop + 14);
  ctx.lineTo(cx + sw * 0.88, torsoTop + 72);
  ctx.quadraticCurveTo(cx, torsoTop + 90, cx - sw * 0.88, torsoTop + 72);
  ctx.closePath();
  ctx.fill();

  if (opts.id === "tommy") {
    // Oversized navy knit folds + stitched patch
    ctx.fillStyle = "#485E84";
    ctx.fillRect(cx + 12, torsoTop + 125, 48, 54);
    ctx.strokeStyle = INK_HEX; ctx.lineWidth = 4; ctx.strokeRect(cx + 12, torsoTop + 125, 48, 54);
    ctx.fillStyle = p.coatDark;
    ctx.fillRect(cx - sw * 0.94, torsoBot - 38, sw * 1.88, 34);
    ctx.strokeRect(cx - sw * 0.94, torsoBot - 38, sw * 1.88, 34);
  } else {
    // Tailored open shirt V-collar + folded coat lapels + double-breasted buttons!
    ctx.fillStyle = p.shirt;
    ctx.beginPath();
    ctx.moveTo(cx - 28, torsoTop + 2);
    ctx.lineTo(cx + 28, torsoTop + 2);
    ctx.lineTo(cx + 16, torsoBot - 80);
    ctx.lineTo(cx - 16, torsoBot - 80);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_HEX; ctx.lineWidth = 5; ctx.stroke();

    // Sharp folded lapels
    ctx.fillStyle = p.coatDark;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + s * 28, torsoTop + 2);
      ctx.lineTo(cx + s * 66, torsoTop + 58);
      ctx.lineTo(cx + s * 36, torsoTop + 108);
      ctx.lineTo(cx + s * 18, torsoTop + 72);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    // Officer gold braid / buttons / Miller's pink Southampton pawnshop receipt!
    const isOfficer = ["smith", "murdoch", "lightoller", "lowe", "miller"].includes(opts.id);
    const btnCol = isOfficer ? "#E5BA54" : "#1C1F26";
    for (let r = 0; r < 3; r++) {
      for (const s of [-1, 1]) {
        ctx.fillStyle = btnCol;
        ctx.beginPath(); ctx.arc(cx + s * 38, torsoTop + 128 + r * 52, 8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = INK_HEX; ctx.lineWidth = 3; ctx.stroke();
      }
    }
    if (opts.id === "miller") {
      // Iconic pink Southampton pawnshop receipt peeking out of Miller's vest pocket!
      ctx.save();
      ctx.translate(cx - 46, torsoTop + 114);
      ctx.rotate(-0.18);
      ctx.fillStyle = "#F7A6B8";
      ctx.fillRect(-16, -34, 34, 42);
      ctx.strokeStyle = INK_HEX; ctx.lineWidth = 3; ctx.strokeRect(-16, -34, 34, 42);
      ctx.strokeStyle = "#8C3B4E"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-10, -22); ctx.lineTo(12, -22); ctx.moveTo(-10, -12); ctx.lineTo(8, -12); ctx.stroke();
      ctx.restore();
    }
    if (opts.id === "fur_man") {
      // Plush heavy beaver-fur shawl collar
      ctx.fillStyle = "#68442C";
      ctx.beginPath(); ctx.ellipse(cx, torsoTop + 26, sw * 1.02, 48, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = INK_HEX; ctx.lineWidth = 8; ctx.stroke();
    }
  }
  ctx.restore();

  // --- 3. SLEEVED ARMS + 5 ARTICULATED JET-BLACK HAND SWAPS (#0A0A0D!) ---
  const hR = opts.handR ?? "relaxed";
  const hL = opts.handL ?? "relaxed";
  const shockRaise = hR === "open_shock" || hL === "open_shock";
  const rArm = shockRaise
    ? { ex: cx - sw - 54, ey: 430, wx: cx - sw - 52, wy: 295 }
    : hR === "point"
      ? { ex: cx - sw - 38, ey: 485, wx: cx - sw - 82, wy: 430 }
      : hR === "grip" || (opts.prop && opts.prop !== "none")
        ? { ex: cx - sw - 26, ey: 515, wx: cx - sw + 12, wy: 495 }
        : { ex: cx - sw - 28, ey: 515, wx: cx - sw + 4, wy: 620 };
  const lArm = shockRaise
    ? { ex: cx + sw + 54, ey: 430, wx: cx + sw + 52, wy: 295 }
    : hL === "cover_mouth"
      ? { ex: cx + sw + 22, ey: 470, wx: cx + 18, wy: 325 }
      : { ex: cx + sw + 28, ey: 515, wx: cx + sw - 4, wy: 620 };

  drawSleeveArm(ctx, cx - sw * 0.78, torsoTop + 34, rArm.ex, rArm.ey, rArm.wx, rArm.wy, p.sleeve, 42, opts.id === "miller");
  drawSleeveArm(ctx, cx + sw * 0.78, torsoTop + 34, lArm.ex, lArm.ey, lArm.wx, lArm.wy, p.sleeve, 42, opts.id === "miller");
  drawHand(ctx, rArm.wx, rArm.wy, hR, -1, 1.0);
  drawHand(ctx, lArm.wx, lArm.wy, hL, 1, 1.0);
  drawHandProp(ctx, opts.prop, rArm.wx, rArm.wy);

  // --- 4. HEAD, NECK, SHARPER JAWLINE & PANIC FLUSH ---
  const hy = 235;
  const rx = 124 * p.headScale;
  const ry = 132 * p.headScale;
  // Clean short neck seated into collar
  ctx.fillStyle = p.skinShade;
  ctx.strokeStyle = INK_HEX; ctx.lineWidth = 7;
  ctx.fillRect(cx - 24, hy + ry - 32, 48, 52); ctx.strokeRect(cx - 24, hy + ry - 32, 48, 52);

  // Subtle tapered jaw oval (sharper & sleeker than pirate round egg!)
  ctx.save();
  const faceFill = opts.panicFlush && opts.panicFlush > 0.6
    ? "#F2565B"
    : opts.panicFlush && opts.panicFlush > 0.2
      ? "#F6A6A2"
      : p.skin;
  ctx.fillStyle = faceFill;
  ctx.strokeStyle = INK_HEX;
  ctx.lineWidth = 9;
  const traceHead = () => {
    ctx.beginPath();
    ctx.moveTo(cx - rx, hy - 14);
    ctx.bezierCurveTo(cx - rx, hy - ry * 1.08, cx + rx, hy - ry * 1.08, cx + rx, hy - 14);
    ctx.bezierCurveTo(cx + rx * 0.96, hy + ry * 0.65, cx + rx * 0.45, hy + ry, cx, hy + ry);
    ctx.bezierCurveTo(cx - rx * 0.45, hy + ry, cx - rx * 0.96, hy + ry * 0.65, cx - rx, hy - 14);
    ctx.closePath();
  };
  traceHead();
  ctx.fill();
  // Crisp soft cel crescent shadow on right/jaw side (FIXED D1: re-trace head before stroke!)
  ctx.save();
  traceHead();
  ctx.clip();
  ctx.fillStyle = opts.panicFlush && opts.panicFlush > 0.3 ? "rgba(180,28,36,0.22)" : "rgba(70,84,128,0.14)";
  ctx.beginPath(); ctx.ellipse(cx + rx * 0.55, hy + ry * 0.35, rx * 0.9, ry * 1.05, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  traceHead();
  ctx.stroke();

  // Cheek blush oval (ref style!)
  const blushAmt = opts.blush ?? (opts.expr === "shy_hopeful" || opts.expr === "panic_sweat" ? 0.55 : 0);
  if (blushAmt > 0.05) {
    ctx.fillStyle = `rgba(255, 112, 134, ${0.55 * blushAmt})`;
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(cx + s * 64, hy + 26, 26, 15, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();

  // --- 5. BESPOKE HAIRSTYLE / PERIOD HEADGEAR (ZERO PIRATE CONE-TUFTS!!) ---
  ctx.save();
  ctx.fillStyle = p.hair;
  ctx.strokeStyle = INK_HEX;
  ctx.lineWidth = 8;
  if (opts.id === "protagonist") {
    // Sleek swept-back layered Mastermind hair + 2 sharp analytical forehead strands!
    ctx.beginPath();
    ctx.moveTo(cx - rx * 1.04, hy - 22);
    ctx.bezierCurveTo(cx - rx * 1.12, hy - ry * 1.08, cx - 22, hy - ry * 1.24, cx + 62, hy - ry * 1.02);
    ctx.bezierCurveTo(cx + rx * 1.12, hy - ry * 0.85, cx + rx * 1.12, hy - 40, cx + rx * 1.02, hy - 8);
    ctx.quadraticCurveTo(cx + 68, hy - 68, cx + 22, hy - 88);
    // Sharp swept side-part fringe!
    ctx.lineTo(cx - 12, hy - 54);
    ctx.lineTo(cx - 28, hy - 90);
    ctx.quadraticCurveTo(cx - 72, hy - 66, cx - rx * 1.04, hy - 22);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Sleek highlight band
    ctx.strokeStyle = p.hairHi; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(cx - 56, hy - ry * 0.72); ctx.quadraticCurveTo(cx + 8, hy - ry * 0.96, cx + 66, hy - ry * 0.74); ctx.stroke();
  } else if (opts.id === "tommy") {
    // Textured brown tweed newsboy flat-cap peeking above tousled fringe!
    ctx.fillStyle = "#5C4332";
    ctx.beginPath(); ctx.ellipse(cx, hy - ry * 0.68, rx * 1.12, 58, -0.04, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3E2C20"; // curved cap visor
    ctx.beginPath(); ctx.ellipse(cx + 12, hy - ry * 0.44, rx * 0.96, 22, 0.06, 0, Math.PI); ctx.fill(); ctx.stroke();
    // Tweed crosshatch texture + tousled brown fringe peeking below visor!
    ctx.strokeStyle = "rgba(180,140,102,0.32)"; ctx.lineWidth = 3;
    for (let tx = -90; tx <= 90; tx += 22) {
      ctx.beginPath(); ctx.moveTo(cx + tx, hy - ry * 0.95); ctx.lineTo(cx + tx - 14, hy - ry * 0.48); ctx.stroke();
    }
    ctx.fillStyle = p.hair; ctx.strokeStyle = INK_HEX; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - rx * 0.8, hy - ry * 0.44); ctx.lineTo(cx - 28, hy - ry * 0.24); ctx.lineTo(cx - 10, hy - ry * 0.4); ctx.lineTo(cx + 22, hy - ry * 0.26); ctx.lineTo(cx + rx * 0.72, hy - ry * 0.42); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (["smith", "murdoch", "lightoller", "lowe"].includes(opts.id)) {
    // Royal Naval Reserve peaked officer cap + gold badge!
    ctx.fillStyle = "#F3F1EA";
    ctx.beginPath(); ctx.ellipse(cx, hy - ry * 0.78, rx * 1.1, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#162033";
    ctx.fillRect(cx - rx * 0.94, hy - ry * 0.62, rx * 1.88, 30); ctx.strokeRect(cx - rx * 0.94, hy - ry * 0.62, rx * 1.88, 30);
    ctx.fillStyle = "#0F131A"; // glossy black visor
    ctx.beginPath(); ctx.ellipse(cx, hy - ry * 0.4, rx * 0.95, 18, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E7BE56";
    ctx.beginPath(); ctx.arc(cx, hy - ry * 0.62, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Side hair tufts under peaked officer cap
    ctx.fillStyle = p.hair;
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(cx + s * (rx * 0.92), hy - 22, 18, 34, s * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Sculpted white beard for Captain Edward Smith!
    if (opts.id === "smith") {
      ctx.fillStyle = "#ECEFF3";
      ctx.beginPath();
      ctx.moveTo(cx - rx * 0.85, hy + 18);
      ctx.bezierCurveTo(cx - rx * 0.92, hy + ry * 1.18, cx + rx * 0.92, hy + ry * 1.18, cx + rx * 0.85, hy + 18);
      ctx.quadraticCurveTo(cx, hy + 72, cx - rx * 0.85, hy + 18);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else {
    // Slick parted crew/passenger hair
    ctx.beginPath();
    ctx.ellipse(cx, hy - ry * 0.6, rx * 1.04, 62, 0, Math.PI * 0.9, Math.PI * 2.1);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();

  // --- 6. EXPRESSIONS (20 DISTINCT!) + BOLD PILL EYEBROWS + #00E5FF IQ EYES + LIP-SYNC ---
  const ex = opts.expr;
  const ey = hy - 8;
  const gx = (opts.lookX ?? 0) * 10;
  const gy = (opts.lookY ?? 0) * 8;
  const isIq = ex === "iq_scan_cyan";
  const isBlink = ex === "blink_closed";
  const isWide = ["shock_wide", "panic_sweat", "awe_wonder", "timid_fear", "shiver_cold"].includes(ex);
  const isNarrow = ["analytical_narrow", "calculating_smirk", "suspicious_side", "determined_jaw", "urgent_command", "grim_realization"].includes(ex);

  // Thick pill-rounded eyebrows (reference video hallmark!)
  const browMap: Record<ExprId, [number, number, number]> = {
    neutral_calm: [0, -56, 0.04],
    analytical_narrow: [0.18, -50, -0.22],
    iq_scan_cyan: [0.22, -52, -0.24],
    shock_wide: [-0.34, -74, 0.2],
    disoriented_wake: [0.24, -62, 0.16],
    suspicious_side: [0.12, -54, -0.18],
    grim_realization: [0.26, -58, 0.18],
    calculating_smirk: [0.06, -54, -0.14],
    urgent_command: [0.24, -50, -0.26],
    whisper_quiet: [0.2, -62, 0.14],
    shy_hopeful: [0.16, -64, 0.16],
    timid_fear: [0.28, -68, 0.24],
    shiver_cold: [0.3, -64, 0.26],
    awe_wonder: [-0.28, -70, 0.12],
    determined_jaw: [0.22, -50, -0.22],
    exhausted_breath: [0.22, -58, 0.14],
    panic_sweat: [0.32, -70, 0.24],
    relief_exhale: [0.12, -60, 0.12],
    doubt_brow: [-0.1, -56, -0.12],
    blink_closed: [0.1, -54, 0.04],
  };
  const [, byOff, bAng] = browMap[ex];
  for (const s of [-1, 1]) {
    const a = ex === "doubt_brow" ? (s === -1 ? -0.24 : 0.18) : s * bAng;
    drawPillBrow(ctx, cx + s * 42, ey + byOff, 48, 13, a);
  }

  // Eyes
  for (const s of [-1, 1]) {
    const x0 = cx + s * 42;
    ctx.save();
    ctx.translate(x0, ey);
    if (isBlink) {
      ctx.strokeStyle = INK_HEX; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(-22, 2); ctx.quadraticCurveTo(0, 12, 22, 2); ctx.stroke();
    } else if (isIq) {
      // Electric #00E5FF cyan neural glint eyes!
      const rg = ctx.createRadialGradient(0, 0, 4, 0, 0, 36);
      rg.addColorStop(0, "rgba(255,255,255,1)");
      rg.addColorStop(0.45, "rgba(0,229,255,0.95)");
      rg.addColorStop(1, "rgba(0,180,255,0)");
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = INK_HEX; ctx.lineWidth = 6;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.ellipse(0, 0, 22, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#00E5FF"; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-4, -4, 4, 0, Math.PI * 2); ctx.fill();
    } else if (isWide || opts.id === "tommy") {
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = INK_HEX; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(0, 0, 23, isWide ? 28 : 25, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = opts.id === "tommy" ? "#3A6FA6" : INK_HEX;
      ctx.beginPath(); ctx.arc(gx * 0.5, gy * 0.5, opts.id === "tommy" ? 13 : 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = INK_HEX;
      ctx.beginPath(); ctx.arc(gx * 0.5, gy * 0.5, 6, 0, Math.PI * 2); ctx.fill();
      // Sparkle highlights
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(gx * 0.5 - 6, gy * 0.5 - 7, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(gx * 0.5 + 6, gy * 0.5 + 6, 2.5, 0, Math.PI * 2); ctx.fill();
    } else {
      // Sharp half-moon / narrowed analytical eye
      ctx.fillStyle = INK_HEX;
      ctx.beginPath();
      ctx.moveTo(-22, isNarrow ? -4 : -8);
      ctx.lineTo(22, isNarrow ? -4 : -8);
      ctx.ellipse(gx * 0.4, isNarrow ? -2 : -5, 16, isNarrow ? 14 : 20, 0, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_HEX; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(-25, isNarrow ? -4 : -8); ctx.lineTo(25, isNarrow ? -4 : -8); ctx.stroke();
      // Crisp tiny pinpoint glint
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(gx * 0.4 - 5, 1, 3.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Sweat drop on panic_sweat / shiver_cold
  if (ex === "panic_sweat" || ex === "exhausted_breath") {
    ctx.fillStyle = "#9CE6FF"; ctx.strokeStyle = INK_HEX; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 88, hy - 54); ctx.quadraticCurveTo(cx + 104, hy - 18, cx + 88, hy - 8); ctx.quadraticCurveTo(cx + 72, hy - 18, cx + 88, hy - 54); ctx.fill(); ctx.stroke();
  }

  // Mouth (4-6 snappy visemes or expression mouth!)
  const my = hy + 56;
  const vis = opts.viseme;
  ctx.strokeStyle = INK_HEX; ctx.lineWidth = 6.5; ctx.fillStyle = "#5B1E28";
  if (vis && vis !== "closed") {
    if (vis === "A") { ctx.beginPath(); ctx.ellipse(cx, my + 4, 22, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    else if (vis === "O") { ctx.beginPath(); ctx.ellipse(cx, my + 4, 15, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    else if (vis === "E") { ctx.beginPath(); ctx.roundRect(cx - 26, my - 8, 52, 20, 10); ctx.fill(); ctx.stroke(); }
    else if (vis === "tense") { ctx.beginPath(); ctx.moveTo(cx - 24, my + 4); ctx.quadraticCurveTo(cx - 10, my - 8, cx, my + 4); ctx.quadraticCurveTo(cx + 10, my + 14, cx + 24, my + 2); ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(cx - 18, my); ctx.quadraticCurveTo(cx, my + 14, cx + 18, my); ctx.stroke(); }
  } else if (ex === "calculating_smirk" || ex === "iq_scan_cyan") {
    ctx.beginPath(); ctx.moveTo(cx - 18, my + 4); ctx.quadraticCurveTo(cx + 6, my + 8, cx + 24, my - 6); ctx.stroke();
  } else if (ex === "shock_wide" || ex === "panic_sweat" || ex === "awe_wonder") {
    ctx.beginPath(); ctx.ellipse(cx, my + 4, 18, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (ex === "shiver_cold" || ex === "timid_fear" || ex === "disoriented_wake") {
    ctx.beginPath(); ctx.moveTo(cx - 22, my + 4); ctx.bezierCurveTo(cx - 8, my - 10, cx + 8, my + 16, cx + 22, my - 2); ctx.stroke();
  } else if (ex === "shy_hopeful" || ex === "relief_exhale") {
    ctx.beginPath(); ctx.moveTo(cx - 20, my - 2); ctx.quadraticCurveTo(cx, my + 18, cx + 20, my - 2); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(cx - 18, my + 2); ctx.lineTo(cx + 18, my + 2); ctx.stroke();
  }

  // Mustache for Murdoch!
  if (opts.id === "murdoch") {
    ctx.fillStyle = p.hair;
    ctx.beginPath(); ctx.ellipse(cx, hy + 36, 30, 9, 0, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
  return c;
}

/** Build a Three.js grounded 2D card character (lit by scene lights + tight 50% contact shadow!). */
export function buildCharacterCardV4(opts: CharRenderOpts, heightMeters = 1.66): THREE.Group {
  const pal = CHAR_PALETTES[opts.id];
  const h = heightMeters * pal.size;
  const w = h * (640 / 960);
  const g = new THREE.Group();

  const tex = new THREE.CanvasTexture(drawCharacterV4Canvas(opts));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    transparent: true,
    alphaTest: 0.08,
    roughness: 0.85,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

  // Shift card bottom boots (y=890/960) precisely to world y = 0!
  const card = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  card.position.y = h * 0.445;
  card.castShadow = true;
  card.receiveShadow = false;
  card.userData.noInk = true;
  g.add(card);

  // Tight soft dark elliptical contact shadow directly beneath boots (52% opacity!)
  const sc = document.createElement("canvas");
  sc.width = sc.height = 128;
  const sctx = sc.getContext("2d")!;
  const rg = sctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  rg.addColorStop(0, "rgba(10,12,20,0.62)");
  rg.addColorStop(0.6, "rgba(10,12,20,0.34)");
  rg.addColorStop(1, "rgba(10,12,20,0)");
  sctx.fillStyle = rg;
  sctx.fillRect(0, 0, 128, 128);
  const sTex = new THREE.CanvasTexture(sc);
  const sh = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 0.62, w * 0.28).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: sTex, transparent: true, opacity: 0.88, depthWrite: false })
  );
  sh.position.y = 0.008;
  sh.userData.noInk = true;
  g.add(sh);

  g.userData.dispose = () => {
    tex.dispose();
    sTex.dispose();
    mat.dispose();
  };
  return g;
}
