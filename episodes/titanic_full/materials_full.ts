// titanic_full · 3-MAP PBR MATERIALS (albedo + bump + roughness on EVERY hero/bg wall — ZERO flat walls!).
import * as THREE from "three";
import { paintedWood } from "../../kit/painted_wood";

const rnd = (s: number) => () => {
  s = (s * 16807) % 2147483647;
  return (s - 1) / 2147483646;
};
const mkCanvas = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const mkTex = (c: HTMLCanvasElement, srgb = true, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
const cache = new Map<string, THREE.Material>();
function onceMat<T extends THREE.Material>(k: string, fn: () => T): T {
  const h = cache.get(k); if (h) return h as T;
  const m = fn(); cache.set(k, m); return m;
}

/** Fluted dark-slate marble museum back-wall (fixes flat blue watch wall from v3!). */
export function museumFlutedWallMat(rx = 3, ry = 1): THREE.MeshStandardMaterial {
  return onceMat(`museum_fluted_${rx}_${ry}`, () => {
    const W = 1024, H = 1024, R = rnd(1985);
    const col = mkCanvas(W, H), g = col.getContext("2d")!;
    const bmp = mkCanvas(W, H), gb = bmp.getContext("2d")!;
    const rgh = mkCanvas(W, H), gr = rgh.getContext("2d")!;

    g.fillStyle = "#26334B"; g.fillRect(0, 0, W, H);
    gb.fillStyle = "#888"; gb.fillRect(0, 0, W, H);
    gr.fillStyle = "#909090"; gr.fillRect(0, 0, W, H);

    // Fluted architectural stone ribs
    for (let x = 0; x < W; x += 64) {
      const grad = g.createLinearGradient(x, 0, x + 64, 0);
      grad.addColorStop(0, "#1D273B");
      grad.addColorStop(0.25, "#334463");
      grad.addColorStop(0.55, "#28364F");
      grad.addColorStop(1, "#182133");
      g.fillStyle = grad; g.fillRect(x, 0, 64, H);

      const bg = gb.createLinearGradient(x, 0, x + 64, 0);
      bg.addColorStop(0, "#222"); bg.addColorStop(0.5, "#eee"); bg.addColorStop(1, "#222");
      gb.fillStyle = bg; gb.fillRect(x, 0, 64, H);
    }
    // Marble mineral veins & soft spotlight stone grain
    for (let v = 0; v < 36; v++) {
      g.strokeStyle = `rgba(190,212,240,${0.05 + R() * 0.08})`;
      g.lineWidth = 1.5 + R() * 3;
      let vx = R() * W, vy = R() * H;
      g.beginPath(); g.moveTo(vx, vy);
      for (let s = 0; s < 10; s++) { vx += (R() - 0.5) * 80; vy += (R() - 0.3) * 90; g.lineTo(vx, vy); }
      g.stroke();
      gr.fillStyle = "rgba(45,45,45,0.45)";
      gr.fillRect(R() * W, R() * H, 20 + R() * 40, 120 + R() * 200);
    }
    // Brass dado trim band
    g.fillStyle = "#8C6F38"; g.fillRect(0, 760, W, 18);
    gb.fillStyle = "#fff"; gb.fillRect(0, 760, W, 18);
    gr.fillStyle = "#484848"; gr.fillRect(0, 760, W, 18);

    return new THREE.MeshStandardMaterial({
      map: mkTex(col, true, rx, ry),
      bumpMap: mkTex(bmp, false, rx, ry),
      bumpScale: 0.032,
      roughnessMap: mkTex(rgh, false, rx, ry),
      roughness: 0.58,
      metalness: 0.16,
    });
  });
}

/** 3-map veined polished dark museum marble floor. */
export function museumMarbleMat(): THREE.MeshStandardMaterial {
  return onceMat("museum_marble_3m", () => {
    const W = 1024, H = 1024, R = rnd(2025);
    const col = mkCanvas(W, H), g = col.getContext("2d")!;
    const bmp = mkCanvas(W, H), gb = bmp.getContext("2d")!;
    const rgh = mkCanvas(W, H), gr = rgh.getContext("2d")!;
    g.fillStyle = "#2A364E"; g.fillRect(0, 0, W, H);
    gb.fillStyle = "#909090"; gb.fillRect(0, 0, W, H);
    gr.fillStyle = "#424242"; gr.fillRect(0, 0, W, H);
    for (let i = 0; i <= 4; i++) {
      g.strokeStyle = "rgba(130,155,190,0.34)"; g.lineWidth = 4;
      g.beginPath(); g.moveTo(i * 256, 0); g.lineTo(i * 256, H); g.stroke();
      g.beginPath(); g.moveTo(0, i * 256); g.lineTo(W, i * 256); g.stroke();
      gb.strokeStyle = "#333"; gb.lineWidth = 5;
      gb.beginPath(); gb.moveTo(i * 256, 0); gb.lineTo(i * 256, H); gb.stroke();
      gb.beginPath(); gb.moveTo(0, i * 256); gb.lineTo(W, i * 256); gb.stroke();
    }
    for (let v = 0; v < 40; v++) {
      g.strokeStyle = `rgba(210,226,248,${0.09 + R() * 0.14})`; g.lineWidth = 1.5 + R() * 3.5;
      let vx = R() * W, vy = R() * H; g.beginPath(); g.moveTo(vx, vy);
      for (let s = 0; s < 14; s++) { vx += (R() - 0.35) * 90; vy += (R() - 0.5) * 65; g.lineTo(vx, vy); }
      g.stroke();
    }
    return new THREE.MeshStandardMaterial({ map: mkTex(col, true, 4, 4), bumpMap: mkTex(bmp, false, 4, 4), bumpScale: 0.012, roughnessMap: mkTex(rgh, false, 4, 4), roughness: 0.25, metalness: 0.16 });
  });
}

/** 3-map riveted peeling-cream bulkhead (seam-aligned organic chips + condensation streaks!). */
export function rivetedCabinWallMat(rx = 2, ry = 1): THREE.MeshStandardMaterial {
  return onceMat(`riv_cream_${rx}_${ry}`, () => {
    const W = 1024, H = 1024, R = rnd(1912);
    const col = mkCanvas(W, H), g = col.getContext("2d")!;
    const bmp = mkCanvas(W, H), gb = bmp.getContext("2d")!;
    const rgh = mkCanvas(W, H), gr = rgh.getContext("2d")!;
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#B8B09E"); bg.addColorStop(0.68, "#CBC3B2"); bg.addColorStop(0.7, "#4F5966"); bg.addColorStop(1, "#373F4A");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    gb.fillStyle = "#888"; gb.fillRect(0, 0, W, H);
    gr.fillStyle = "#c8c8c8"; gr.fillRect(0, 0, W, H);
    for (const y of [0, 340, 710, 1024]) {
      g.strokeStyle = "rgba(25,28,34,0.72)"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
      gb.strokeStyle = "#222"; gb.lineWidth = 5; gb.beginPath(); g.moveTo(0, y); g.lineTo(W, y); gb.stroke();
    }
    for (const x of [0, 256, 512, 768]) {
      g.strokeStyle = "rgba(25,28,34,0.72)"; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke();
      gb.strokeStyle = "#222"; gb.lineWidth = 5; gb.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); gb.stroke();
    }
    for (const y of [22, 322, 360, 690, 728, 1002]) for (let x = 24; x < W; x += 48) {
      g.fillStyle = y > 710 ? "#6C7684" : "#D4CDBB"; g.beginPath(); g.arc(x, y, 5, 0, 6.29); g.fill();
      gb.fillStyle = "#fff"; gb.beginPath(); gb.arc(x, y, 5.5, 0, 6.29); gb.fill();
    }
    // Seam-aligned irregular rust/peeling flecks
    for (let i = 0; i < 16; i++) {
      const sy = i % 2 === 0 ? 706 : 344;
      const cx = R() * W, cy = sy + (R() - 0.5) * 40, pw = 22 + R() * 52, ph = 8 + R() * 18;
      for (const [sc, fl] of [[1.15, "rgba(110,60,30,0.45)"], [0.76, "rgba(62,70,82,0.75)"]] as const) {
        g.fillStyle = fl; g.beginPath();
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2, rd = 0.65 + R() * 0.5;
          const px = cx + Math.cos(a) * pw * sc * rd, py = cy + Math.sin(a) * ph * sc * rd;
          if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.closePath(); g.fill();
      }
    }
    for (let i = 0; i < 32; i++) {
      const x = R() * W, y0 = R() * 320, len = 140 + R() * 440;
      const isRust = i % 3 === 0;
      const lg = g.createLinearGradient(0, y0, 0, y0 + len);
      lg.addColorStop(0, isRust ? "rgba(116,58,28,0.38)" : "rgba(55,68,84,0.22)"); lg.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = lg; g.fillRect(x, y0, 4 + R() * 6, len);
      if (!isRust) { gr.fillStyle = "rgba(48,48,48,0.65)"; gr.fillRect(x, y0, 6, len * 0.85); }
    }
    return new THREE.MeshStandardMaterial({ map: mkTex(col, true, rx, ry), bumpMap: mkTex(bmp, false, rx, ry), bumpScale: 0.02, roughnessMap: mkTex(rgh, false, rx, ry), roughness: 0.8, metalness: 0.14 });
  });
}

export function darkRivetedIronMat(rx = 2, ry = 2, tint = "#3A4350"): THREE.MeshStandardMaterial {
  return onceMat(`dark_iron_${tint}_${rx}_${ry}`, () => {
    const W = 512, H = 512, R = rnd(412);
    const col = mkCanvas(W, H), g = col.getContext("2d")!;
    const bmp = mkCanvas(W, H), gb = bmp.getContext("2d")!;
    const rgh = mkCanvas(W, H), gr = rgh.getContext("2d")!;
    g.fillStyle = tint; g.fillRect(0, 0, W, H);
    gb.fillStyle = "#888"; gb.fillRect(0, 0, W, H);
    gr.fillStyle = "#8e8e8e"; gr.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = R() < 0.5 ? "rgba(18,22,28,0.18)" : "rgba(110,72,44,0.12)";
      g.fillRect(R() * W, R() * H, 35 + R() * 90, 20 + R() * 70);
    }
    for (const p of [0, 256]) {
      g.strokeStyle = "rgba(12,14,18,0.75)"; g.lineWidth = 4;
      g.beginPath(); g.moveTo(0, p); g.lineTo(W, p); g.stroke();
      g.beginPath(); g.moveTo(p, 0); g.lineTo(p, H); g.stroke();
      gb.strokeStyle = "#222"; gb.lineWidth = 5;
      gb.beginPath(); g.moveTo(0, p); gb.lineTo(W, p); gb.stroke();
      gb.beginPath(); g.moveTo(p, 0); gb.lineTo(p, H); gb.stroke();
    }
    for (const y of [16, 240, 272, 496]) for (let x = 20; x < W; x += 36) {
      g.fillStyle = "#5D6774"; g.beginPath(); g.arc(x, y, 4, 0, 6.29); g.fill();
      gb.fillStyle = "#fff"; gb.beginPath(); gb.arc(x, y, 4.5, 0, 6.29); gb.fill();
    }
    return new THREE.MeshStandardMaterial({ map: mkTex(col, true, rx, ry), bumpMap: mkTex(bmp, false, rx, ry), bumpScale: 0.022, roughnessMap: mkTex(rgh, false, rx, ry), roughness: 0.52, metalness: 0.6 });
  });
}

export const dampDeckWoodMat = () => paintedWood({ base: "#6A4B34", width: 0.16, len: 1.9, metres: 1.6, grain: 1.4, variation: 0.11, seam: "#22150E", edge: 0.14, nails: false, rough: 0.58, relief: 1.5, seed: 14 });
export const mahoganyMat = () => paintedWood({ base: "#6B2E20", width: 0.18, len: 2.0, metres: 1.5, grain: 1.6, variation: 0.09, seam: "#2A120C", edge: 0.18, nails: false, rough: 0.28, relief: 0.8, seed: 42 });
export const carvedWoodMat = () => paintedWood({ base: "#D4AA73", width: 0.09, len: 0, metres: 0.45, grain: 1.6, variation: 0.08, seam: "#9A6F3E", edge: 0.2, nails: false, rough: 0.72, relief: 0.5, seed: 88 });

export function woolBlanketMat(stripe = "#753130"): THREE.MeshStandardMaterial {
  return onceMat(`wool_${stripe}`, () => {
    const W = 512, H = 512;
    const c = mkCanvas(W, H), g = c.getContext("2d")!;
    g.fillStyle = "#4A4F5A"; g.fillRect(0, 0, W, H);
    for (const [y, h, col] of [[54, 42, stripe], [108, 12, "#C9BEA6"], [390, 42, stripe], [364, 12, "#C9BEA6"]] as const) { g.fillStyle = col; g.fillRect(0, y, W, h); }
    for (let y = 0; y < H; y += 6) { g.fillStyle = y % 12 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)"; g.fillRect(0, y, W, 2); }
    return new THREE.MeshStandardMaterial({ map: mkTex(c, true), roughness: 0.96, metalness: 0 });
  });
}

export function brassMat(color = "#BE9546"): THREE.MeshStandardMaterial {
  return onceMat(`br_${color}`, () => {
    const c = mkCanvas(256, 256), g = c.getContext("2d")!;
    g.fillStyle = color; g.fillRect(0, 0, 256, 256);
    const R = rnd(77);
    for (let i = 0; i < 80; i++) { g.fillStyle = R() < 0.5 ? "rgba(50,36,12,0.05)" : "rgba(255,235,175,0.06)"; g.fillRect(0, R() * 256, 256, 2); }
    return new THREE.MeshStandardMaterial({ map: mkTex(c, true), roughness: 0.3, metalness: 0.78 });
  });
}

/** Custom clock/calendar plate generator (used for 2:20 AM pocket watch, 11:03 PM clock, April 14 1912 plate!). */
export function clockDialMat(hour: number, minute: number, label: string, rusted = true): THREE.MeshStandardMaterial {
  return onceMat(`clk_${hour}_${minute}_${label}`, () => {
    const S = 1024, cx = S / 2, cy = S / 2;
    const c = mkCanvas(S, S), g = c.getContext("2d")!;
    const rg = g.createRadialGradient(cx, cy, 40, cx, cy, S * 0.49);
    rg.addColorStop(0, rusted ? "#E9DFCA" : "#F5F2EA");
    rg.addColorStop(0.75, rusted ? "#CBB89C" : "#DDD6C8");
    rg.addColorStop(1, rusted ? "#6E4C2C" : "#8A7A62");
    g.fillStyle = rg; g.fillRect(0, 0, S, S);
    if (rusted) { g.strokeStyle = "rgba(122,60,26,0.42)"; g.lineWidth = 34; g.beginPath(); g.arc(cx + 28, cy + 44, 340, 0.2, 4.1); g.stroke(); }
    g.strokeStyle = "#1E1916"; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, 444, 0, 6.29); g.stroke();
    const romans = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
    g.fillStyle = "#1E1916"; g.font = "bold 74px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      g.save(); g.translate(cx + Math.cos(a) * 336, cy + Math.sin(a) * 336); g.rotate(a + Math.PI / 2); g.fillText(romans[i], 0, 0); g.restore();
    }
    if (label) { g.font = "bold 44px Georgia, serif"; g.fillStyle = "#3E2C1A"; g.fillText(label, cx, cy + 168); }
    const hand = (ang: number, len: number, w: number) => {
      g.save(); g.translate(cx, cy); g.rotate(ang); g.fillStyle = "#121012";
      g.beginPath(); g.moveTo(-w, 44); g.lineTo(-w * 0.4, -len); g.lineTo(0, -len - 22); g.lineTo(w * 0.4, -len); g.lineTo(w, 44); g.closePath(); g.fill(); g.restore();
    };
    hand(((hour % 12 + minute / 60) / 12) * Math.PI * 2, 235, 22);
    hand((minute / 60) * Math.PI * 2, 365, 14);
    g.fillStyle = "#8C652D"; g.beginPath(); g.arc(cx, cy, 24, 0, 6.29); g.fill();
    if (rusted) { g.strokeStyle = "rgba(38,26,16,0.65)"; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 210, cy - 330); g.lineTo(cx - 48, cy - 55); g.lineTo(cx + 188, cy + 240); g.stroke(); }
    return new THREE.MeshStandardMaterial({ map: mkTex(c, true), roughness: 0.42, metalness: 0.08 });
  });
}

export function calendarPlateMat(): THREE.MeshStandardMaterial {
  return onceMat("cal_apr14_v4", () => {
    const W = 1024, H = 512, c = mkCanvas(W, H), g = c.getContext("2d")!;
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#CCA352"); bg.addColorStop(0.5, "#AC853B"); bg.addColorStop(1, "#7F5D25");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#3E2A11"; g.lineWidth = 18; g.strokeRect(20, 20, W - 40, H - 40);
    g.fillStyle = "#2A1B0A"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "bold 56px Georgia, serif"; g.fillText("SUNDAY", W / 2, 118);
    g.font = "bold 124px Georgia, serif"; g.fillText("APRIL 14", W / 2, 268);
    g.font = "bold 92px Georgia, serif"; g.fillText("1912", W / 2, 392);
    for (const [bx, by] of [[68, 68], [W - 68, 68], [68, H - 68], [W - 68, H - 68]]) {
      g.fillStyle = "#D4AF5A"; g.beginPath(); g.arc(bx, by, 18, 0, 6.29); g.fill();
    }
    return new THREE.MeshStandardMaterial({ map: mkTex(c, true), roughness: 0.34, metalness: 0.68 });
  });
}

export function chalkDiagramMat(): THREE.MeshStandardMaterial {
  return onceMat("chalk_diagram_v4", () => {
    const W = 1024, H = 640, c = mkCanvas(W, H), g = c.getContext("2d")!;
    g.fillStyle = "#4A2319"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(240,245,255,0.92)"; g.lineWidth = 6;
    // Hull top-down + iceberg bow diagram
    g.beginPath(); g.moveTo(120, 220); g.lineTo(680, 220); g.quadraticCurveTo(860, 260, 890, 320); g.quadraticCurveTo(860, 380, 680, 420); g.lineTo(120, 420); g.closePath(); g.stroke();
    // 6 flooded compartments red chalk vs 2 head-on cyan!
    g.strokeStyle = "#FF5858"; g.lineWidth = 5;
    for (let i = 0; i < 6; i++) { const x = 520 + i * 54; g.beginPath(); g.moveTo(x, 226); g.lineTo(x, 414); g.stroke(); }
    g.fillStyle = "#FFFFFF"; g.font = "bold 40px monospace"; g.fillText("HEAD-ON: 2 COMP. → LIVE", 130, 120);
    g.fillStyle = "#FF7878"; g.fillText("SCRAPE: 6 COMP. → SINK", 130, 540);
    g.strokeStyle = "#00E5FF"; g.lineWidth = 5;
    g.beginPath(); g.moveTo(180, 320); g.lineTo(440, 320); g.stroke();
    g.fillStyle = "#00E5FF"; g.font = "bold 26px monospace"; g.fillText("CENTER TURBINE → RUDDER", 160, 285);
    return new THREE.MeshStandardMaterial({ map: mkTex(c, true), roughness: 0.45, metalness: 0.05 });
  });
}

export function boilerGaugeMat(): THREE.MeshStandardMaterial {
  return onceMat("gauge_215", () => {
    const S = 512, cx = S / 2, cy = S / 2, c = mkCanvas(S, S), g = c.getContext("2d")!;
    g.fillStyle = "#E7D9BE"; g.fillRect(0, 0, S, S);
    g.strokeStyle = "#C62828"; g.lineWidth = 26; g.beginPath(); g.arc(cx, cy, 185, -0.35, 0.72); g.stroke();
    g.fillStyle = "#1E1918"; g.font = "bold 46px Georgia, serif"; g.textAlign = "center";
    g.fillText("215 PSI", cx, cy + 115);
    g.save(); g.translate(cx, cy); g.rotate(1.95);
    g.beginPath(); g.moveTo(-10, 26); g.lineTo(0, -180); g.lineTo(10, 26); g.closePath(); g.fill(); g.restore();
    return new THREE.MeshStandardMaterial({ map: mkTex(c, true), roughness: 0.42, metalness: 0.1 });
  });
}

export function coinFaceMat(): THREE.MeshStandardMaterial {
  return onceMat("coin_v4", () => {
    const S = 512, cx = S / 2, cy = S / 2, c = mkCanvas(S, S), g = c.getContext("2d")!;
    const rg = g.createRadialGradient(cx - 40, cy - 50, 20, cx, cy, 260);
    rg.addColorStop(0, "#F5D783"); rg.addColorStop(0.55, "#C7963E"); rg.addColorStop(1, "#7B571E");
    g.fillStyle = rg; g.fillRect(0, 0, S, S);
    g.strokeStyle = "#4A3110"; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, 224, 0, 6.29); g.stroke();
    g.fillStyle = "#5D3E14"; g.font = "bold 44px Georgia, serif"; g.textAlign = "center";
    g.fillText("LUCKY · 1912", cx, cy - 82); g.fillText("NORTH ATL.", cx, cy + 122);
    g.strokeStyle = "#4E3410"; g.lineWidth = 14;
    g.beginPath(); g.moveTo(cx, cy - 40); g.lineTo(cx, cy + 54); g.moveTo(cx - 40, cy - 10); g.lineTo(cx + 40, cy - 10); g.stroke();
    return new THREE.MeshStandardMaterial({ map: mkTex(c, true), roughness: 0.25, metalness: 0.85 });
  });
}

/** Layered drifting cloud night sky shader dome (ZERO flat white moon discs!). */
export function buildCloudSkyDome(sunset = false): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uTop: { value: new THREE.Color(sunset ? "#2D568C" : "#112445") },
      uHor: { value: new THREE.Color(sunset ? "#E8A46C" : "#284B7A") },
      uCloud: { value: new THREE.Color(sunset ? "#FFD4A8" : "#6F94C4") },
      uMoonDir: { value: new THREE.Vector3(0.45, 0.36, -0.82).normalize() },
    },
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uTop, uHor, uCloud, uMoonDir; varying vec3 vD;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
      float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.02; a *= 0.5; } return v; }
      void main(){
        vec3 d = normalize(vD);
        vec3 col = mix(uHor, uTop, pow(clamp(d.y, 0.0, 1.0), 0.55));
        vec2 cuv = d.xz / max(d.y + 0.14, 0.08) * 1.4 + vec2(uTime * 0.03, uTime * 0.012);
        float cMask = smoothstep(0.42, 0.78, fbm(cuv)) * smoothstep(0.0, 0.18, d.y);
        col = mix(col, uCloud, cMask * 0.62);
        float mDot = max(dot(d, uMoonDir), 0.0);
        col += vec3(0.85, 0.92, 1.0) * (pow(mDot, 22.0) * 0.45 + pow(mDot, 280.0) * 1.4);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(220, 32, 20), mat);
  m.userData.noInk = true;
  return m;
}
