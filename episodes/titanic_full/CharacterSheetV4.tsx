// titanic_full · 16:9 BESPOKE CHARACTER, 20-EXPRESSION & 5-HAND-SWAP SHEET (v4 Hybrid Studio).
// Pure HTML5 2D Canvas inside Remotion -> razor crisp vector output in < 4 seconds!
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import {
  ALL_EXPRESSIONS,
  drawCharacterV4Canvas,
  HAND_HEX,
  INK_HEX,
  type CharId,
  type CharRenderOpts,
  type HandSwap,
} from "./character_v4";

const CAST_LIST: Array<{ id: CharId; label: string; opts: Partial<CharRenderOpts> }> = [
  { id: "protagonist", label: "PROTAGONIST (19) · Swept Hair", opts: { expr: "iq_scan_cyan", handR: "point", prop: "coin" } },
  { id: "tommy", label: "TOMMY (8) · Tweed Cap + Toy", opts: { expr: "shy_hopeful", blush: 0.55, handR: "grip", prop: "toy_boat" } },
  { id: "miller", label: "MILLER · Polish Cuff / Ladle / Receipt", opts: { expr: "panic_sweat", panicFlush: 0.25, handR: "grip", prop: "baton_keys" } },
  { id: "smith", label: "CAPT. SMITH · White Beard + RNR", opts: { expr: "doubt_brow", handR: "relaxed" } },
  { id: "murdoch", label: "1ST OFF. MURDOCH · Mustache", opts: { expr: "urgent_command", handR: "point" } },
  { id: "lightoller", label: "2ND OFF. LIGHTOLLER · Stern", opts: { expr: "determined_jaw", handR: "grip" } },
  { id: "lowe", label: "5TH OFF. LOWE · Boat 14 Lantern", opts: { expr: "relief_exhale", handR: "grip", prop: "lantern" } },
  { id: "fur_man", label: "FUR-COAT MAN · Heavy Collar", opts: { expr: "urgent_command", handR: "point" } },
];

const HAND_SWAPS: HandSwap[] = ["relaxed", "grip", "point", "open_shock", "cover_mouth"];

export const CharacterSheetV4: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    const W = 1920, H = 1080;

    // Clean deep-slate production sheet background
    ctx.fillStyle = "#0E1729";
    ctx.fillRect(0, 0, W, H);

    // Header bar
    ctx.fillStyle = "#16233D";
    ctx.fillRect(0, 0, W, 62);
    ctx.strokeStyle = "#00E5FF";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 62); ctx.lineTo(W, 62); ctx.stroke();

    ctx.fillStyle = "#E8F4FF";
    ctx.font = "900 24px Arial Black, sans-serif";
    ctx.fillText("RMS TITANIC v4 HYBRID STUDIO — BESPOKE CHARACTER, 20-EXPRESSION & 5-HAND-SWAP SHEET", 26, 40);

    // Verified Ink & Hand color swatches at top right!
    const drawSwatch = (x: number, hex: string, lbl: string) => {
      ctx.fillStyle = hex;
      ctx.fillRect(x, 14, 34, 34);
      ctx.strokeStyle = "#7BA8CC";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, 14, 34, 34);
      ctx.fillStyle = "#C6E8FF";
      ctx.font = "bold 14px monospace";
      ctx.fillText(`${lbl} ${hex}`, x + 42, 36);
    };
    drawSwatch(1465, INK_HEX, "INK");
    drawSwatch(1685, HAND_HEX, "HAND");

    // --- ROW 1: ALL 8 BESPOKE CHARACTER TURNAROUNDS (Full Body!) ---
    ctx.fillStyle = "#00E5FF";
    ctx.font = "bold 16px Arial Black, sans-serif";
    ctx.fillText("1. ALL 8 UNIQUE CAST SILHOUETTES (ZERO PIRATE-KIT REUSE · JET-BLACK HANDS & INK · SLEEVED ARMS)", 28, 90);

    const cardW = 224, cardH = 336, gap = 12;
    const startX = 24, startY = 102;
    CAST_LIST.forEach((c, i) => {
      const x = startX + i * (cardW + gap);
      const y = startY;
      ctx.fillStyle = "#E8EEF7";
      ctx.beginPath(); ctx.roundRect(x, y, cardW, cardH, 10); ctx.fill();
      ctx.strokeStyle = "#2E4A73"; ctx.lineWidth = 2; ctx.stroke();

      const chCv = drawCharacterV4Canvas({ id: c.id, expr: c.opts.expr ?? "neutral_calm", ...c.opts });
      ctx.drawImage(chCv, x + 2, y + 2, cardW - 4, cardH - 28);

      // Subtle footer label strip
      ctx.fillStyle = "#16233D";
      ctx.beginPath(); ctx.roundRect(x, y + cardH - 30, cardW, 30, [0, 0, 10, 10]); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 11px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(c.label, x + cardW / 2, y + cardH - 11);
      ctx.textAlign = "left";
    });

    // --- SECTION 2: ALL 20 DRAWN EXPRESSIONS (2 rows x 10 cols, zoomed head crop!) ---
    ctx.fillStyle = "#00E5FF";
    ctx.font = "bold 16px Arial Black, sans-serif";
    ctx.fillText("2. ALL 20 DRAWN EXPRESSIONS (PROTAGONIST · BOLD PILL BROWS · #00E5FF IQ GLINT · PANIC FLUSH & BLUSH)", 28, 472);

    const exCols = 10, exW = 178, exH = 178, exGap = 9;
    ALL_EXPRESSIONS.forEach((expr, i) => {
      const r = Math.floor(i / exCols);
      const col = i % exCols;
      const x = 24 + col * (exW + exGap);
      const y = 486 + r * (exH + 14);
      ctx.fillStyle = "#EDF3FA";
      ctx.beginPath(); ctx.roundRect(x, y, exW, exH, 8); ctx.fill();
      ctx.strokeStyle = expr === "iq_scan_cyan" ? "#00E5FF" : "#2D476E";
      ctx.lineWidth = expr === "iq_scan_cyan" ? 3 : 1.5;
      ctx.stroke();

      const chCv = drawCharacterV4Canvas({
        id: "protagonist",
        expr,
        panicFlush: expr === "panic_sweat" ? 0.65 : 0,
        blush: expr === "shy_hopeful" ? 0.75 : 0,
        handR: expr === "shock_wide" ? "open_shock" : "relaxed",
        handL: expr === "shock_wide" ? "open_shock" : "relaxed",
      });
      // Zoom cleanly onto head + shoulders (source 110, 45, 420, 420)
      ctx.drawImage(chCv, 110, 45, 420, 420, x + 4, y + 2, exW - 8, exH - 26);

      ctx.fillStyle = "#142038";
      ctx.beginPath(); ctx.roundRect(x, y + exH - 24, exW, 24, [0, 0, 8, 8]); ctx.fill();
      ctx.fillStyle = expr === "iq_scan_cyan" ? "#00E5FF" : "#E4F0FF";
      ctx.font = "bold 11px monospace";
      ctx.textAlign = "center";
      ctx.fillText(expr, x + exW / 2, y + exH - 8);
      ctx.textAlign = "left";
    });

    // --- SECTION 3: ALL 5 ARTICULATED JET-BLACK HAND SWAPS (#0A0A0D) ---
    ctx.fillStyle = "#00E5FF";
    ctx.font = "bold 16px Arial Black, sans-serif";
    ctx.fillText("3. ALL 5 ARTICULATED SLEEVED-ARM JET-BLACK HAND SWAPS (#0A0A0D · ZERO BROWN/MAROON HANDS!)", 28, 898);

    const hW = 362, hH = 148, hGap = 15;
    HAND_SWAPS.forEach((swap, i) => {
      const x = 24 + i * (hW + hGap);
      const y = 910;
      ctx.fillStyle = "#EDF3FA";
      ctx.beginPath(); ctx.roundRect(x, y, hW, hH, 10); ctx.fill();
      ctx.strokeStyle = "#31517D"; ctx.lineWidth = 2; ctx.stroke();

      const chCv = drawCharacterV4Canvas({
        id: "protagonist",
        expr: swap === "open_shock" ? "shock_wide" : swap === "cover_mouth" ? "timid_fear" : "calculating_smirk",
        handR: swap,
        handL: swap,
        prop: swap === "grip" ? "wrench" : swap === "point" ? "coin" : "none",
      });
      // Crop torso + sleeved arms + hands cleanly!
      ctx.drawImage(chCv, 0, 260, 640, 390, x + 6, y + 2, hW - 12, hH - 28);

      ctx.fillStyle = "#16233D";
      ctx.beginPath(); ctx.roundRect(x, y + hH - 26, hW, 26, [0, 0, 10, 10]); ctx.fill();
      ctx.fillStyle = "#FFD078";
      ctx.font = "bold 13px monospace";
      ctx.textAlign = "center";
      ctx.fillText(`HAND SWAP: "${swap}"  (${HAND_HEX})`, x + hW / 2, y + hH - 8);
      ctx.textAlign = "left";
    });
  }, []);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E1729" }}>
      <canvas ref={ref} width={1920} height={1080} style={{ width: 1920, height: 1080 }} />
    </AbsoluteFill>
  );
};
