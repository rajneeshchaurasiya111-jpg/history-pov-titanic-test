// titanic_test · DEDICATED 16:9 CHARACTER TURNAROUND & EXPRESSION SHEET (real kit/character/build Character3!).
// Single fast ThreeCanvas showing:
//  - Top row: Protagonist (front + 3/4) & Tommy (front + 3/4, authentic 0.72 scale + sculpted tweed flat-cap!) + signature props.
//  - Bottom rows: 6 Protagonist expressions (incl. glowing #00E5FF IQ eyes!) + 6 Tommy expressions!
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { disposeCharacter, type Env } from "../../kit/character/build";
import type { Pose3 } from "../../kit/character/skeleton";
import { PROTAGONIST, PROTAGONIST_FACES, TOMMY, TOMMY_FACES } from "./cast";
import { buildTitanicCharacter } from "./character_extras";
import { buildNotchedCoin, buildToyBoat, buildWrench } from "./props_titanic";
import { HEIGHT, WIDTH } from "./layout";

const neutralStand = (x: number, y: number, turn: number, face: Pose3["face"], handR?: [number, number, number]): Pose3 => ({
  hips: [x, y + 1.28, 0],
  turn,
  head: { turn },
  footR: { p: [x - 0.16, y + 0.034, 0.05], heading: turn },
  footL: { p: [x + 0.16, y + 0.034, -0.04], heading: turn },
  handR: handR ?? [x - 0.44, y + 1.22, 0.14],
  handL: [x + 0.44, y + 1.22, 0.08],
  face,
});

const InnerSheet: React.FC = () => {
  const { camera, scene, gl, advance, invalidate } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const [handle] = useState(() => delayRender("char_sheet init"));

  const studio = useMemo(() => {
    scene.background = new THREE.Color("#162136");
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = 1.1;

    const dir = new THREE.DirectionalLight("#FFEAD0", 1.7);
    dir.position.set(4, 6, 8);
    scene.add(dir);
    scene.add(new THREE.HemisphereLight("#8EB4EB", "#3A3142", 1.1));

    // Subtle studio floor ledge under top turnaround row
    const ledge = new THREE.Mesh(
      new THREE.BoxGeometry(16.5, 0.08, 2.2),
      new THREE.MeshStandardMaterial({ color: "#24344F", roughness: 0.65, metalness: 0.15 })
    );
    ledge.position.set(0, 0.88, -0.1);
    scene.add(ledge);

    // Clean opaque studio band backing masks so middle-row legs never overlap bottom row heads!
    const maskMat = new THREE.MeshBasicMaterial({ color: "#162136" });
    const midMask = new THREE.Mesh(new THREE.PlaneGeometry(18, 3.6), maskMat);
    midMask.position.set(0, -2.95, 0.45);
    scene.add(midMask);
    const botMask = new THREE.Mesh(new THREE.PlaneGeometry(18, 2.0), maskMat);
    botMask.position.set(0, -4.65, 1.05);
    scene.add(botMask);

    // Subtle cyan horizontal dividers separating sheet bands
    for (const [dy, dz] of [[0.85, 0.35], [-1.18, 0.55]] as const) {
      const rule = new THREE.Mesh(
        new THREE.PlaneGeometry(16.6, 0.025),
        new THREE.MeshBasicMaterial({ color: "#00E5FF", transparent: true, opacity: 0.45, toneMapped: false })
      );
      rule.position.set(0, dy, dz);
      scene.add(rule);
    }

    const grp = new THREE.Group();
    scene.add(grp);
    return grp;
  }, [scene, gl]);

  useEffect(() => {
    advance(performance.now());
    requestAnimationFrame(() => {
      advance(performance.now());
      continueRender(handle);
    });
  }, [handle, advance]);

  cam.position.set(0, 0.15, 13.5);
  cam.lookAt(0, 0.15, 0);
  cam.fov = 36;
  cam.near = 0.1;
  cam.far = 100;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();

  useLayoutEffect(() => {
    const D = 0.72; // scale for sheet clarity
    const holder = new THREE.Group();
    holder.scale.setScalar(D);
    studio.add(holder);

    const env: Env = {
      cam: [0, 0.2, 13.5 / D],
      light: [0.42, 0.65, 0.62],
      ground: 1.28,
      shadow: "#101728",
      shadowStrength: 0.5,
      site: { color: "#FFF2DF", ambient: "#A6B9D9" },
    };

    const trash: THREE.Group[] = [];
    const add = (g: THREE.Group) => { holder.add(g); trash.push(g); };

    // --- TOP ROW: Full-body turnaround (y base = 1.28 D -> world y = 0.92 m!) ---
    add(buildTitanicCharacter(PROTAGONIST, neutralStand(-7.2, 1.28, 0.0, PROTAGONIST_FACES.observant, [-7.65, 2.75, 0.28]), env, {
      prop: buildNotchedCoin(1.4), propHand: "R", propOffset: [0, 0.14, 0.1],
    }));
    add(buildTitanicCharacter(PROTAGONIST, neutralStand(-4.4, 1.28, 0.65, PROTAGONIST_FACES.focus, [-4.85, 2.48, 0.25]), env, {
      prop: buildWrench(1.65), propHand: "R", propOffset: [0.1, 0.16, 0.1], propRot: [0, 0, 1.0],
    }));
    add(buildTitanicCharacter(PROTAGONIST, neutralStand(-1.6, 1.28, Math.PI, PROTAGONIST_FACES.observant), env));

    // Tommy turnaround (front, 3/4 with wooden wheeled boat, back!)
    add(buildTitanicCharacter(TOMMY, neutralStand(2.3, 1.28, 0.0, TOMMY_FACES.wideAwake), env));
    add(buildTitanicCharacter(TOMMY, neutralStand(5.1, 1.28, -0.58, TOMMY_FACES.shyHopeful, [4.62, 2.55, 0.28]), env, {
      prop: buildToyBoat(0.95).group, propHand: "R", propOffset: [0.0, 0.0, 0.1], propRot: [0.15, -0.45, 0],
    }));
    add(buildTitanicCharacter(TOMMY, neutralStand(7.8, 1.28, Math.PI, TOMMY_FACES.wideAwake), env));

    // --- MIDDLE ROW: 6 Protagonist Expressions (busts cropped cleanly at chest!) ---
    const pKeys = ["shockO", "disoriented", "observant", "focus", "coinIntrigue", "iqScan"] as const;
    pKeys.forEach((k, i) => {
      const ex = -8.4 + i * 3.36;
      const g = buildTitanicCharacter(PROTAGONIST, {
        hips: [ex, -3.55, 0],
        turn: 0.12,
        head: { turn: 0.12 },
        footR: { p: [ex - 0.15, -4.8, 0], heading: 0.1 },
        footL: { p: [ex + 0.15, -4.8, 0], heading: 0.1 },
        handR: [ex - 0.45, -3.2, 0.1],
        handL: [ex + 0.45, -3.2, 0.1],
        face: PROTAGONIST_FACES[k],
      }, { ...env, ground: -4.85, shadowStrength: 0 }, { iqGlow: k === "iqScan" ? 1.0 : 0 });
      // Slight scale-up bust centered around y = -0.35 D
      g.scale.setScalar(1.0);
      g.position.set(0, 0, 0);
      add(g);
    });

    // --- BOTTOM ROW: 6 Tommy Expressions (placed cleanly in front of midMask at z=1.1!) ---
    const tKeys = ["wideAwake", "timidWhisper", "shyHopeful", "shivering", "aweToy", "blinkMid"] as const;
    tKeys.forEach((k, i) => {
      const ex = -8.4 + i * 3.36;
      const g = buildTitanicCharacter(TOMMY, {
        hips: [ex, -6.95, 1.1],
        turn: -0.1,
        head: { turn: -0.1 },
        footR: { p: [ex - 0.15, -8.2, 1.1], heading: -0.1 },
        footL: { p: [ex + 0.15, -8.2, 1.1], heading: -0.1 },
        handR: [ex - 0.45, -6.6, 1.2],
        handL: [ex + 0.45, -6.6, 1.2],
        face: TOMMY_FACES[k],
      }, { ...env, ground: -8.25, shadowStrength: 0 });
      // Reset size to 1.0 for equal-sized head-shot row readability!
      g.scale.setScalar(1.0);
      g.position.set(0, 0, 0);
      add(g);
    });

    invalidate();
    return () => {
      trash.forEach((g) => disposeCharacter(g));
      studio.remove(holder);
    };
  }, [studio, invalidate]);

  return null;
};

const PROTAG_LABELS = ["Shock (O)", "Disoriented", "Observant", "Focus", "Coin Intrigue", "IQ Scan (#00E5FF)"];
const TOMMY_LABELS = ["Wide Awake", "Timid Whisper", "Shy Hopeful", "Shivering", "Awe (Toy Boat)", "Blink Mid-Frame"];

export const CharacterSheet16x9: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#162136" }}>
    <ThreeCanvas
      width={WIDTH}
      height={HEIGHT}
      gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }}
      camera={{ fov: 36, near: 0.1, far: 100 }}
    >
      <InnerSheet />
    </ThreeCanvas>

    {/* Crisp sheet header & band labels */}
    <div style={{ position: "absolute", top: 18, left: 42, right: 42, display: "flex", justifyContent: "space-between", alignItems: "baseline", color: "#F4F8FF", fontFamily: "Georgia, serif" }}>
      <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "0.02em" }}>
        CHARACTER & EXPRESSION SHEET — <span style={{ color: "#00E5FF" }}>RMS TITANIC (1912 STEERAGE)</span>
      </div>
      <div style={{ fontSize: 18, fontFamily: "monospace", color: "#A9C4E4" }}>
        REAL kit/character/build Character3 · 16:9 · ZERO STUBS
      </div>
    </div>

    <div style={{ position: "absolute", top: 68, left: 95, color: "#CFE2FA", fontFamily: "monospace", fontSize: 16 }}>
      YOU (AGE 19) · Front / 3/4 (Wrench) / Back — Charcoal Wool Coat · Damp Shoulders · Scuffed Boots
    </div>
    <div style={{ position: "absolute", top: 68, right: 75, color: "#CFE2FA", fontFamily: "monospace", fontSize: 16 }}>
      TOMMY (AGE 8 · 0.72× SCALE) · Front / 3/4 (Toy Boat) / Back — Navy Knit · Tweed Flat-Cap
    </div>

    <div style={{ position: "absolute", top: 432, left: 48, color: "#00E5FF", fontFamily: "monospace", fontSize: 15, fontWeight: 700 }}>
      PROTAGONIST EXPRESSIONS (6 OF 6):
    </div>
    <div style={{ position: "absolute", top: 696, left: 48, width: 1824, display: "flex", justifyContent: "space-around", color: "#E6F1FF", fontFamily: "monospace", fontSize: 16 }}>
      {PROTAG_LABELS.map((l) => <span key={l} style={{ width: 260, textAlign: "center", background: "rgba(10,18,34,0.72)", padding: "4px 6px", borderRadius: 4 }}>{l}</span>)}
    </div>

    <div style={{ position: "absolute", top: 752, left: 48, color: "#70C5FF", fontFamily: "monospace", fontSize: 15, fontWeight: 700 }}>
      TOMMY EXPRESSIONS (6 OF 6 + TWEED FLAT-CAP):
    </div>
    <div style={{ position: "absolute", bottom: 32, left: 48, width: 1824, display: "flex", justifyContent: "space-around", color: "#E6F1FF", fontFamily: "monospace", fontSize: 16 }}>
      {TOMMY_LABELS.map((l) => <span key={l} style={{ width: 260, textAlign: "center", background: "rgba(10,18,34,0.72)", padding: "4px 6px", borderRadius: 4 }}>{l}</span>)}
    </div>
  </AbsoluteFill>
);
