// titanic_test · PROCEDURAL PBR CANVAS MATERIALS (100% deterministic, zero external texture gaps).
// Every iron bulkhead, plank, blanket, brass plate, dial, and tweed cap gets real grain/rivets/wear/bump/roughness.
import * as THREE from "three";
import { paintedWood } from "../../kit/painted_wood";

const rnd = (s: number) => () => {
  s = (s * 16807) % 2147483647;
  return (s - 1) / 2147483646;
};

const mkCanvas = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};

const mkTex = (c: HTMLCanvasElement, srgb = true, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const texCache = new Map<string, THREE.Material>();
function onceMat<T extends THREE.Material>(k: string, fn: () => T): T {
  const hit = texCache.get(k);
  if (hit) return hit as T;
  const m = fn();
  texCache.set(k, m);
  return m;
}

/** Riveted G-Deck bulkhead: peeling warm cream paint over slate iron, seam lines, raised rivets, rust drips & condensation streaks. */
export function rivetedCabinWallMat(rx = 2, ry = 1): THREE.MeshStandardMaterial {
  return onceMat(`rivet_cream_${rx}_${ry}`, () => {
    const W = 1024, H = 1024;
    const R = rnd(1912);
    const col = mkCanvas(W, H), g = col.getContext("2d")!;
    const bmp = mkCanvas(W, H), gb = bmp.getContext("2d")!;
    const rgh = mkCanvas(W, H), gr = rgh.getContext("2d")!;

    // Base aged cream marine enamel (subtle cool tint at bottom, soot near top)
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#B8B09E");
    bg.addColorStop(0.2, "#CEC7B6");
    bg.addColorStop(0.68, "#BFB7A5");
    bg.addColorStop(0.7, "#505A66"); // lower dado slate-grey steel
    bg.addColorStop(1, "#3A424D");
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);
    gb.fillStyle = "#888";
    gb.fillRect(0, 0, W, H);
    gr.fillStyle = "#c8c8c8"; // matte painted iron
    gr.fillRect(0, 0, W, H);

    // Subtle tonal brushwork variation
    for (let i = 0; i < 48; i++) {
      const x = R() * W, y = R() * H, rw = 60 + R() * 140, rh = 30 + R() * 90;
      g.fillStyle = R() < 0.5 ? "rgba(65,58,48,0.06)" : "rgba(240,235,218,0.07)";
      g.fillRect(x, y, rw, rh);
    }

    // Horizontal panel seams + vertical riveted plates
    const drawSeam = (x0: number, y0: number, x1: number, y1: number) => {
      g.strokeStyle = "rgba(28,30,36,0.68)"; g.lineWidth = 4;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      g.strokeStyle = "rgba(240,232,210,0.22)"; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x0 + 3, y0 + 3); g.lineTo(x1 + 3, y1 + 3); g.stroke();
      gb.strokeStyle = "#222"; gb.lineWidth = 5;
      gb.beginPath(); gb.moveTo(x0, y0); gb.lineTo(x1, y1); gb.stroke();
    };
    const rows = [0, 340, 710, 1024];
    for (const y of rows) drawSeam(0, y, W, y);
    for (const x of [0, 256, 512, 768]) drawSeam(x, 0, x, H);

    // Rivets along seams
    const rivet = (x: number, y: number) => {
      g.fillStyle = "rgba(40,36,34,0.62)";
      g.beginPath(); g.arc(x + 2, y + 2, 5.5, 0, 6.29); g.fill();
      g.fillStyle = y > 710 ? "#6A7482" : "#D4CDBB";
      g.beginPath(); g.arc(x, y, 5, 0, 6.29); g.fill();
      g.fillStyle = "rgba(255,250,235,0.45)";
      g.beginPath(); g.arc(x - 1.5, y - 1.5, 2, 0, 6.29); g.fill();
      gb.fillStyle = "#fff";
      gb.beginPath(); gb.arc(x, y, 5.5, 0, 6.29); gb.fill();
    };
    for (const y of [22, 322, 360, 690, 728, 1002]) {
      for (let x = 24; x < W; x += 48) rivet(x, y);
    }
    for (const x of [16, 240, 272, 496, 528, 752, 784, 1008]) {
      for (let y = 40; y < H; y += 52) rivet(x, y);
    }

    // Dado rail molding line
    g.fillStyle = "#2E3540"; g.fillRect(0, 698, W, 16);
    g.fillStyle = "#7D858E"; g.fillRect(0, 695, W, 4);
    gb.fillStyle = "#eee"; g.fillRect(0, 695, W, 18);

    // Authentic irregular peeling paint flakes concentrated near seams & lower dado (NOT polka-dot mid-wall ovals!)
    for (let i = 0; i < 14; i++) {
      const seamY = i % 2 === 0 ? 706 : (i % 3 === 0 ? 344 : 980);
      const cx = R() * W;
      const cy = seamY + (R() - 0.5) * 44;
      const pw = 24 + R() * 58;
      const ph = 8 + R() * 18;
      const drawJagged = (scale: number, fill: string) => {
        g.fillStyle = fill;
        g.beginPath();
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          const rad = 0.65 + R() * 0.55;
          const px = cx + Math.cos(a) * pw * scale * rad;
          const py = cy + Math.sin(a) * ph * scale * rad;
          if (k === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        g.closePath();
        g.fill();
      };
      drawJagged(1.12, "rgba(110,60,30,0.45)");
      drawJagged(0.78, "rgba(62,70,82,0.72)");
    }

    // Vertical damp condensation streaks (glossy in roughness map!) & soft rust drips
    for (let i = 0; i < 34; i++) {
      const x = R() * W, y0 = R() * 320, len = 140 + R() * 480;
      const isRust = i % 3 === 0;
      const lg = g.createLinearGradient(0, y0, 0, y0 + len);
      if (isRust) {
        lg.addColorStop(0, "rgba(116,58,28,0.42)");
        lg.addColorStop(1, "rgba(116,58,28,0)");
      } else {
        lg.addColorStop(0, "rgba(55,68,84,0.22)");
        lg.addColorStop(1, "rgba(55,68,84,0)");
      }
      g.fillStyle = lg;
      g.fillRect(x, y0, isRust ? 5 + R() * 6 : 3 + R() * 7, len);
      if (!isRust) {
        gr.fillStyle = "rgba(50,50,50,0.65)"; // wet sheen
        gr.fillRect(x, y0, 5 + R() * 6, len * 0.85);
      }
    }

    return new THREE.MeshStandardMaterial({
      map: mkTex(col, true, rx, ry),
      bumpMap: mkTex(bmp, false, rx, ry),
      bumpScale: 0.018,
      roughnessMap: mkTex(rgh, false, rx, ry),
      roughness: 0.82,
      metalness: 0.14,
    });
  });
}

/** Dark riveted cast-iron boiler & lower-hull plate material. */
export function darkRivetedIronMat(rx = 2, ry = 2, tint = "#3D4652"): THREE.MeshStandardMaterial {
  return onceMat(`dark_iron_${tint}_${rx}_${ry}`, () => {
    const W = 512, H = 512, R = rnd(412);
    const col = mkCanvas(W, H), g = col.getContext("2d")!;
    const bmp = mkCanvas(W, H), gb = bmp.getContext("2d")!;
    g.fillStyle = tint; g.fillRect(0, 0, W, H);
    gb.fillStyle = "#888"; gb.fillRect(0, 0, W, H);

    for (let i = 0; i < 60; i++) {
      g.fillStyle = R() < 0.5 ? "rgba(18,22,28,0.16)" : "rgba(110,72,44,0.12)";
      g.fillRect(R() * W, R() * H, 35 + R() * 90, 20 + R() * 70);
    }
    for (const p of [0, 256]) {
      g.strokeStyle = "rgba(12,14,18,0.75)"; g.lineWidth = 4;
      g.beginPath(); g.moveTo(0, p); g.lineTo(W, p); g.stroke();
      g.beginPath(); g.moveTo(p, 0); g.lineTo(p, H); g.stroke();
      gb.strokeStyle = "#222"; gb.lineWidth = 5;
      gb.beginPath(); gb.moveTo(0, p); gb.lineTo(W, p); gb.stroke();
      gb.beginPath(); gb.moveTo(p, 0); gb.lineTo(p, H); gb.stroke();
    }
    for (const y of [16, 240, 272, 496]) for (let x = 20; x < W; x += 36) {
      g.fillStyle = "#1E242B"; g.beginPath(); g.arc(x + 1.5, y + 1.5, 4.5, 0, 6.29); g.fill();
      g.fillStyle = "#5D6774"; g.beginPath(); g.arc(x, y, 4, 0, 6.29); g.fill();
      gb.fillStyle = "#fff"; gb.beginPath(); gb.arc(x, y, 4.5, 0, 6.29); gb.fill();
    }
    return new THREE.MeshStandardMaterial({
      map: mkTex(col, true, rx, ry),
      bumpMap: mkTex(bmp, false, rx, ry),
      bumpScale: 0.022,
      roughness: 0.56,
      metalness: 0.58,
    });
  });
}

/** Damp weathered steerage wood planks via real kit paintedWood(). */
export function dampCabinDeckMat(): THREE.MeshStandardMaterial {
  return onceMat("damp_deck_wood", () =>
    paintedWood({
      base: "#6B4E37",
      width: 0.16,
      len: 1.9,
      metres: 1.6,
      grain: 1.4,
      variation: 0.11,
      seam: "#241710",
      edge: 0.14,
      nails: true,
      rough: 0.62,
      relief: 1.6,
      seed: 14,
    })
  );
}

/** Warm hand-carved unpainted pine/beechwood for Tommy's toy boat. */
export function carvedWoodMat(): THREE.MeshStandardMaterial {
  return onceMat("carved_toy_wood", () =>
    paintedWood({
      base: "#D4AA73",
      width: 0.09,
      len: 0,
      metres: 0.45,
      grain: 1.6,
      variation: 0.08,
      seam: "#9A6F3E",
      edge: 0.2,
      nails: false,
      rough: 0.72,
      relief: 0.5,
      seed: 88,
    })
  );
}

/** Bunk frame dark oiled timber via real kit paintedWood(). */
export function bunkWoodMat(): THREE.MeshStandardMaterial {
  return onceMat("bunk_wood", () =>
    paintedWood({
      base: "#7A5233",
      width: 0.12,
      len: 1.4,
      metres: 1.0,
      grain: 1.3,
      variation: 0.09,
      seam: "#2E1C10",
      edge: 0.16,
      nails: true,
      rough: 0.68,
      relief: 1.1,
      seed: 29,
    })
  );
}

/** Coarse woven striped 1912 steerage wool blanket. */
export function woolBlanketMat(stripeColor = "#753130"): THREE.MeshStandardMaterial {
  return onceMat(`wool_blanket_${stripeColor}`, () => {
    const W = 512, H = 512, R = rnd(307);
    const c = mkCanvas(W, H), g = c.getContext("2d")!;
    g.fillStyle = "#4A4F5A"; // charcoal-grey coarse wool base
    g.fillRect(0, 0, W, H);
    // Broad classic steerage blanket stripes
    for (const [y, h, col] of [
      [54, 42, stripeColor], [108, 12, "#C9BEA6"],
      [390, 42, stripeColor], [364, 12, "#C9BEA6"],
    ] as const) {
      g.fillStyle = col; g.fillRect(0, y, W, h);
    }
    // Twill weave threads
    for (let y = 0; y < H; y += 6) {
      g.fillStyle = y % 12 === 0 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.08)";
      g.fillRect(0, y, W, 2);
    }
    for (let i = 0; i < 180; i++) {
      g.fillStyle = R() < 0.5 ? "rgba(255,245,225,0.05)" : "rgba(20,18,16,0.09)";
      g.fillRect(R() * W, R() * H, 2, 16 + R() * 24);
    }
    const bmp = mkCanvas(W, H), gb = bmp.getContext("2d")!;
    gb.fillStyle = "#808080"; gb.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 4) {
      gb.fillStyle = y % 8 === 0 ? "#9c9c9c" : "#666";
      gb.fillRect(0, y, W, 2);
    }
    return new THREE.MeshStandardMaterial({
      map: mkTex(c, true, 1, 1),
      bumpMap: mkTex(bmp, false, 1, 1),
      bumpScale: 0.012,
      roughness: 0.96,
      metalness: 0,
    });
  });
}

/** Veined dark slate-navy museum marble floor (brightened slightly so ambient floor detail reads cleanly!). */
export function museumMarbleMat(): THREE.MeshStandardMaterial {
  return onceMat("museum_marble", () => {
    const W = 1024, H = 1024, R = rnd(2025);
    const c = mkCanvas(W, H), g = c.getContext("2d")!;
    g.fillStyle = "#2E3B52"; g.fillRect(0, 0, W, H);
    // Subtle tile grid
    g.strokeStyle = "rgba(120,145,180,0.34)"; g.lineWidth = 3;
    for (let i = 0; i <= 4; i++) {
      g.beginPath(); g.moveTo(i * 256, 0); g.lineTo(i * 256, H); g.stroke();
      g.beginPath(); g.moveTo(0, i * 256); g.lineTo(W, i * 256); g.stroke();
    }
    // Delicate pale marble veins
    for (let v = 0; v < 34; v++) {
      g.strokeStyle = `rgba(195,215,240,${0.08 + R() * 0.12})`;
      g.lineWidth = 1.5 + R() * 3;
      let x = R() * W, y = R() * H;
      g.beginPath(); g.moveTo(x, y);
      for (let s = 0; s < 14; s++) {
        x += (R() - 0.35) * 90; y += (R() - 0.5) * 65;
        g.lineTo(x, y);
      }
      g.stroke();
    }
    return new THREE.MeshStandardMaterial({
      map: mkTex(c, true, 4, 4),
      roughness: 0.24,
      metalness: 0.14,
    });
  });
}

/** Brushed antique tarnished brass PBR material (subtle micro-grain, never loud wood stripes!). */
export function tarnishedBrassMat(color = "#B99147"): THREE.MeshStandardMaterial {
  return onceMat(`brass_${color}`, () => {
    const W = 256, H = 256, R = rnd(77);
    const c = mkCanvas(W, H), g = c.getContext("2d")!;
    g.fillStyle = color; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) {
      g.fillStyle = R() < 0.5 ? "rgba(55,40,16,0.045)" : "rgba(255,235,175,0.055)";
      g.fillRect(0, R() * H, W, 1 + R() * 2);
    }
    return new THREE.MeshStandardMaterial({
      map: mkTex(c, true, 1, 1),
      roughness: 0.32,
      metalness: 0.76,
    });
  });
}

/** Bolted brass calendar plate reading "APRIL 14, 1912" (diegetic artifact, NOT a room signboard!). */
export function calendarPlateMat(): THREE.MeshStandardMaterial {
  return onceMat("calendar_plate_apr14", () => {
    const W = 1024, H = 512;
    const c = mkCanvas(W, H), g = c.getContext("2d")!;
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#C9A14E"); bg.addColorStop(0.5, "#A9823A"); bg.addColorStop(1, "#7F5D25");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);

    // Beveled engraved border
    g.strokeStyle = "#3E2A11"; g.lineWidth = 18; g.strokeRect(20, 20, W - 40, H - 40);
    g.strokeStyle = "#E8CE82"; g.lineWidth = 5; g.strokeRect(36, 36, W - 72, H - 72);

    // Engraved patina lines & condensation droplets
    const R = rnd(1412);
    for (let i = 0; i < 90; i++) {
      g.fillStyle = R() < 0.5 ? "rgba(45,30,10,0.08)" : "rgba(255,240,190,0.08)";
      g.fillRect(0, R() * H, W, 2);
    }
    g.fillStyle = "#2A1B0A";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = "bold 56px Georgia, serif";
    g.fillText("SUNDAY", W / 2, 118);
    g.strokeStyle = "#2A1B0A"; g.lineWidth = 4;
    g.beginPath(); g.moveTo(150, 158); g.lineTo(W - 150, 158); g.stroke();
    g.font = "bold 124px Georgia, serif";
    g.fillText("APRIL 14", W / 2, 268);
    g.font = "bold 92px Georgia, serif";
    g.fillText("1912", W / 2, 392);

    // Subtle brass rim highlight on text
    g.globalAlpha = 0.25;
    g.fillStyle = "#F5DF9A";
    g.font = "bold 124px Georgia, serif";
    g.fillText("APRIL 14", W / 2 - 2, 266);
    g.globalAlpha = 1;

    // 4 corner bolt heads
    for (const [bx, by] of [[68, 68], [W - 68, 68], [68, H - 68], [W - 68, H - 68]]) {
      g.fillStyle = "#3A2711"; g.beginPath(); g.arc(bx + 3, by + 3, 20, 0, 6.29); g.fill();
      g.fillStyle = "#D4AF5A"; g.beginPath(); g.arc(bx, by, 18, 0, 6.29); g.fill();
      g.strokeStyle = "#4A3114"; g.lineWidth = 5;
      g.beginPath(); g.moveTo(bx - 12, by - 5); g.lineTo(bx + 12, by + 5); g.stroke();
    }
    return new THREE.MeshStandardMaterial({
      map: mkTex(c, true),
      roughness: 0.34,
      metalness: 0.68,
    });
  });
}

/** Museum vitrine plaque for the recovered pocket watch. */
export function museumPlaqueMat(): THREE.MeshStandardMaterial {
  return onceMat("museum_plaque", () => {
    const W = 1024, H = 320;
    const c = mkCanvas(W, H), g = c.getContext("2d")!;
    g.fillStyle = "#181F2C"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#B8934A"; g.lineWidth = 10; g.strokeRect(14, 14, W - 28, H - 28);
    g.fillStyle = "#E8CE8E"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "bold 58px Georgia, serif"; g.fillText("POCKET WATCH · ARTIFACT 1912-B", W / 2, 108);
    g.fillStyle = "#B6C4D8"; g.font = "38px Arial, sans-serif";
    g.fillText("RECOVERED NORTH ATLANTIC · 12,500 FT", W / 2, 198);
    g.fillStyle = "#7C91B0"; g.font = "italic 30px Georgia, serif";
    g.fillText("Hands seized at 02:20 AM", W / 2, 260);
    return new THREE.MeshStandardMaterial({
      map: mkTex(c, true),
      roughness: 0.4,
      metalness: 0.35,
    });
  });
}

/** Rusted North Atlantic pocket watch enamel dial (Roman numerals, stopped at 2:20, hairline cracks & water stain). */
export function pocketWatchDialMat(): THREE.MeshStandardMaterial {
  return onceMat("pocket_watch_dial", () => {
    const S = 1024, cx = S / 2, cy = S / 2;
    const c = mkCanvas(S, S), g = c.getContext("2d")!;
    const rg = g.createRadialGradient(cx, cy, 40, cx, cy, S * 0.49);
    rg.addColorStop(0, "#E7DEC8");
    rg.addColorStop(0.68, "#CDBCA0");
    rg.addColorStop(0.92, "#926B46");
    rg.addColorStop(1, "#553821");
    g.fillStyle = rg; g.fillRect(0, 0, S, S);

    // Water rust ring stain
    g.strokeStyle = "rgba(122,60,26,0.45)";
    g.lineWidth = 34;
    g.beginPath(); g.arc(cx + 28, cy + 44, 340, 0.2, 4.1); g.stroke();

    // Outer railroad minute track
    g.strokeStyle = "#2A2018"; g.lineWidth = 8;
    g.beginPath(); g.arc(cx, cy, 446, 0, 6.29); g.stroke();
    g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, 412, 0, 6.29); g.stroke();
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
      const r0 = i % 5 === 0 ? 408 : 420;
      g.lineWidth = i % 5 === 0 ? 8 : 3;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      g.lineTo(cx + Math.cos(a) * 444, cy + Math.sin(a) * 444);
      g.stroke();
    }

    // Roman numerals
    const romans = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
    g.fillStyle = "#241B14"; g.font = "bold 76px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      g.save();
      g.translate(cx + Math.cos(a) * 338, cy + Math.sin(a) * 338);
      g.rotate(a + Math.PI / 2);
      g.fillText(romans[i], 0, 0);
      g.restore();
    }

    // Sub-seconds ring
    g.strokeStyle = "#3E2E20"; g.lineWidth = 5;
    g.beginPath(); g.arc(cx, cy + 162, 86, 0, 6.29); g.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * 70, cy + 162 + Math.sin(a) * 70);
      g.lineTo(cx + Math.cos(a) * 86, cy + 162 + Math.sin(a) * 86);
      g.stroke();
    }

    // Hour hand at ~2:20 & Minute hand at 20 min!
    const drawHand = (ang: number, len: number, w: number) => {
      g.save(); g.translate(cx, cy); g.rotate(ang);
      g.fillStyle = "#1E1916";
      g.beginPath(); g.moveTo(-w, 48); g.lineTo(-w * 0.45, -len); g.lineTo(0, -len - 24);
      g.lineTo(w * 0.45, -len); g.lineTo(w, 48); g.closePath(); g.fill();
      g.restore();
    };
    drawHand((70 / 360) * Math.PI * 2, 235, 22);   // 2:20 hour
    drawHand((120 / 360) * Math.PI * 2, 370, 14);  // 20 min
    g.fillStyle = "#7D592C"; g.beginPath(); g.arc(cx, cy, 24, 0, 6.29); g.fill();

    // Enamel crack lines
    g.strokeStyle = "rgba(42,30,20,0.68)"; g.lineWidth = 4;
    g.beginPath(); g.moveTo(cx - 210, cy - 340); g.lineTo(cx - 48, cy - 55); g.lineTo(cx + 12, cy + 28); g.lineTo(cx + 188, cy + 240); g.stroke();
    g.beginPath(); g.moveTo(cx - 48, cy - 55); g.lineTo(cx + 160, cy - 110); g.stroke();

    return new THREE.MeshStandardMaterial({
      map: mkTex(c, true),
      roughness: 0.45,
      metalness: 0.08,
    });
  });
}

/** 1912 brass boiler pressure gauge dial. */
export function boilerGaugeMat(): THREE.MeshStandardMaterial {
  return onceMat("boiler_gauge_dial", () => {
    const S = 512, cx = S / 2, cy = S / 2;
    const c = mkCanvas(S, S), g = c.getContext("2d")!;
    g.fillStyle = "#E7D9BE"; g.fillRect(0, 0, S, S);
    // Red danger arc
    g.strokeStyle = "#C62828"; g.lineWidth = 26;
    g.beginPath(); g.arc(cx, cy, 185, -0.35, 0.72); g.stroke();
    g.strokeStyle = "#2A241E"; g.lineWidth = 6;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * 165, cy + Math.sin(a) * 165);
      g.lineTo(cx + Math.cos(a) * 212, cy + Math.sin(a) * 212);
      g.stroke();
    }
    g.fillStyle = "#241D18"; g.font = "bold 46px Georgia, serif"; g.textAlign = "center";
    g.fillText("STEAM", cx, cy + 92);
    g.font = "bold 36px Georgia, serif"; g.fillText("215 PSI", cx, cy + 136);
    // Needle pinned high!
    g.save(); g.translate(cx, cy); g.rotate(1.95);
    g.fillStyle = "#1E1918";
    g.beginPath(); g.moveTo(-10, 26); g.lineTo(0, -180); g.lineTo(10, 26); g.closePath(); g.fill();
    g.restore();
    g.fillStyle = "#9C7834"; g.beginPath(); g.arc(cx, cy, 20, 0, 6.29); g.fill();
    return new THREE.MeshStandardMaterial({ map: mkTex(c, true), roughness: 0.42, metalness: 0.1 });
  });
}

/** Brown tweed woven texture for Tommy's flat-cap. */
export function tweedCapMat(): THREE.MeshStandardMaterial {
  return onceMat("tweed_cap", () => {
    const W = 256, H = 256, R = rnd(555);
    const c = mkCanvas(W, H), g = c.getContext("2d")!;
    g.fillStyle = "#5C4332"; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) {
      g.fillStyle = ((x + y) / 8) % 2 === 0 ? "rgba(135,102,72,0.42)" : "rgba(42,30,22,0.42)";
      g.fillRect(x, y, 8, 8);
    }
    for (let i = 0; i < 120; i++) {
      g.fillStyle = R() < 0.5 ? "rgba(210,180,140,0.12)" : "rgba(24,18,14,0.16)";
      g.fillRect(R() * W, R() * H, 10, 2);
    }
    return new THREE.MeshStandardMaterial({ map: mkTex(c, true, 2, 2), roughness: 0.94, metalness: 0 });
  });
}

/** Embossed vintage brass coin face texture. */
export function coinFaceMat(): THREE.MeshStandardMaterial {
  return onceMat("coin_face_brass", () => {
    const S = 512, cx = S / 2, cy = S / 2;
    const c = mkCanvas(S, S), g = c.getContext("2d")!;
    const rg = g.createRadialGradient(cx - 50, cy - 60, 20, cx, cy, 260);
    rg.addColorStop(0, "#F3D37E"); rg.addColorStop(0.55, "#C7963E"); rg.addColorStop(1, "#7B571E");
    g.fillStyle = rg; g.fillRect(0, 0, S, S);
    g.strokeStyle = "#4A3110"; g.lineWidth = 10;
    g.beginPath(); g.arc(cx, cy, 224, 0, 6.29); g.stroke();
    g.setLineDash([12, 10]); g.lineWidth = 6;
    g.beginPath(); g.arc(cx, cy, 198, 0, 6.29); g.stroke(); g.setLineDash([]);
    g.fillStyle = "#5D3E14"; g.font = "bold 46px Georgia, serif"; g.textAlign = "center";
    g.fillText("LUCKY · 1912", cx, cy - 86);
    g.fillText("NORTH ATL.", cx, cy + 126);
    // Embossed crest crown + anchor silhouette
    g.strokeStyle = "#4E3410"; g.lineWidth = 14;
    g.beginPath(); g.moveTo(cx, cy - 42); g.lineTo(cx, cy + 56); g.stroke();
    g.beginPath(); g.moveTo(cx - 42, cy - 12); g.lineTo(cx + 42, cy - 12); g.stroke();
    g.beginPath(); g.arc(cx, cy + 18, 46, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
    return new THREE.MeshStandardMaterial({ map: mkTex(c, true), roughness: 0.28, metalness: 0.82 });
  });
}

/** Crisp HUD telemetry plaque for #00E5FF IQ scan overlays (wide padding so ZERO right-edge clipping!). */
export function hudCardMat(title: string, value: string, accent = "#00E5FF"): THREE.MeshBasicMaterial {
  return onceMat(`hud_${title}_${value}_${accent}`, () => {
    const W = 640, H = 148;
    const c = mkCanvas(W, H), g = c.getContext("2d")!;
    g.fillStyle = "rgba(8,22,40,0.82)";
    g.fillRect(0, 0, W, H);
    g.strokeStyle = accent; g.lineWidth = 5;
    g.strokeRect(4, 4, W - 8, H - 8);
    g.fillStyle = accent;
    g.fillRect(4, 4, 16, H - 8);
    g.font = "bold 26px monospace"; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillStyle = "#B8EFFF"; g.fillText(title, 36, 46);
    g.font = "bold 40px monospace"; g.fillStyle = "#FFFFFF";
    g.fillText(value, 36, 102);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.94, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
  });
}
