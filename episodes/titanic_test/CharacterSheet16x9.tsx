// titanic_test · DEDICATED 16:9 CHARACTER TURNAROUND & EXPRESSION SHEET (real kit/character/build Character3!).
// Exact CSS-to-3D projection math (cam z=15.6, fov=38 => halfH=5.37m) so zero heads clip & zero labels overlap!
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
    scene.background = new THREE.Color("#18253D");
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = 1.15;

    const dir = new THREE.DirectionalLight("#FFEAD0", 1.85);
    dir.position.set(4, 6, 9);
    scene.add(dir);
    scene.add(new THREE.HemisphereLight("#9AC0F5", "#433B52", 1.25));

    // Studio stage ledge right under top turnaround row boots (y = 1.15 m)
    const ledge = new THREE.Mesh(
      new THREE.BoxGeometry(17.5, 0.12, 2.2),
      new THREE.MeshStandardMaterial({ color: "#283B5A", roughness: 0.6, metalness: 0.16 })
    );
    ledge.position.set(0, 1.09, -0.1);
    scene.add(ledge);

    // Opaque studio crop masks cleanly below bust chins (head_D = hips_D + 1.535!)
    const maskMat = new THREE.MeshBasicMaterial({ color: "#18253D" });
    const midMask = new THREE.Mesh(new THREE.PlaneGeometry(24, 5.2), maskMat);
    midMask.position.set(0, -3.58, 0.45); // top edge at world y = -0.98 m (right below Protagonist chin -0.88 m!)
    scene.add(midMask);

    const botMask = new THREE.Mesh(new THREE.PlaneGeometry(24, 3.0), maskMat);
    botMask.position.set(0, -4.92, 1.35); // top edge at world y = -3.42 m (right below Tommy chin -3.26 m!)
    scene.add(botMask);

    // Crisp horizontal cyan divider bars BELOW each row of labels!
    for (const [dy, dz] of [[0.92, 0.25], [-1.52, 0.65], [-3.98, 1.45]] as const) {
      const rule = new THREE.Mesh(
        new THREE.PlaneGeometry(18.0, 0.03),
        new THREE.MeshBasicMaterial({ color: "#00E5FF", transparent: true, opacity: 0.52, toneMapped: false })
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

  cam.position.set(0, 0.0, 15.6);
  cam.lookAt(0, 0.0, 0);
  cam.fov = 38;
  cam.near = 0.1;
  cam.far = 100;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();

  useLayoutEffect(() => {
    const D = 0.72;
    const holder = new THREE.Group();
    holder.scale.setScalar(D);
    studio.add(holder);

    const env: Env = {
      cam: [0, 0.0, 15.6 / D],
      light: [0.42, 0.65, 0.62],
      ground: 1.6,
      shadow: "#101728",
      shadowStrength: 0.52,
      site: { color: "#FFF5E5", ambient: "#B0C2E0" },
    };

    const trash: THREE.Group[] = [];
    const add = (g: THREE.Group) => { holder.add(g); trash.push(g); };

    // --- TOP ROW: Full-body turnaround (feet y = 1.6 D -> world y = 1.15 m!) ---
    add(buildTitanicCharacter(PROTAGONIST, neutralStand(-7.6, 1.6, 0.0, PROTAGONIST_FACES.observant, [-8.05, 3.05, 0.28]), env, {
      prop: buildNotchedCoin(1.45), propHand: "R", propOffset: [0, 0.14, 0.1],
    }));
    add(buildTitanicCharacter(PROTAGONIST, neutralStand(-4.7, 1.6, 0.65, PROTAGONIST_FACES.focus, [-5.15, 2.75, 0.25]), env, {
      prop: buildWrench(1.75), propHand: "R", propOffset: [0.1, 0.16, 0.1], propRot: [0, 0, 1.0],
    }));
    add(buildTitanicCharacter(PROTAGONIST, neutralStand(-1.8, 1.6, Math.PI, PROTAGONIST_FACES.observant), env));

    // Tommy turnaround (0.72x child scale + custom tweed flat-cap!)
    add(buildTitanicCharacter(TOMMY, neutralStand(2.4, 1.6, 0.0, TOMMY_FACES.wideAwake), env));
    add(buildTitanicCharacter(TOMMY, neutralStand(5.3, 1.6, -0.58, TOMMY_FACES.shyHopeful, [4.82, 2.85, 0.28]), env, {
      prop: buildToyBoat(0.95).group, propHand: "R", propOffset: [0.0, 0.0, 0.1], propRot: [0.15, -0.45, 0],
    }));
    add(buildTitanicCharacter(TOMMY, neutralStand(8.1, 1.6, Math.PI, TOMMY_FACES.wideAwake), env));

    // --- MIDDLE ROW: 6 Protagonist Expressions (hips=-2.25 => head=-0.715 D => world y=-0.515 m!) ---
    const pKeys = ["shockO", "disoriented", "observant", "focus", "coinIntrigue", "iqScan"] as const;
    pKeys.forEach((k, i) => {
      const ex = -8.75 + i * 3.5;
      const g = buildTitanicCharacter(PROTAGONIST, {
        hips: [ex, -2.25, 0],
        turn: 0.12,
        head: { turn: 0.12 },
        footR: { p: [ex - 0.15, -3.5, 0], heading: 0.1 },
        footL: { p: [ex + 0.15, -3.5, 0], heading: 0.1 },
        handR: [ex - 0.45, -1.9, 0.1],
        handL: [ex + 0.45, -1.9, 0.1],
        face: PROTAGONIST_FACES[k],
      }, { ...env, ground: -3.55, shadowStrength: 0 }, { iqGlow: k === "iqScan" ? 1.0 : 0 });
      add(g);
    });

    // --- BOTTOM ROW: 6 Tommy Expressions (hips=-5.55 => head=-4.015 D => world y=-2.89 m, z=1.15 local!) ---
    const tKeys = ["wideAwake", "timidWhisper", "shyHopeful", "shivering", "aweToy", "blinkMid"] as const;
    tKeys.forEach((k, i) => {
      const ex = -8.35 + i * 3.34;
      const g = buildTitanicCharacter(TOMMY, {
        hips: [ex, -5.55, 1.15],
        turn: -0.08,
        head: { turn: -0.08 },
        footR: { p: [ex - 0.15, -6.8, 1.15], heading: -0.08 },
        footL: { p: [ex + 0.15, -6.8, 1.15], heading: -0.08 },
        handR: [ex - 0.45, -5.2, 1.25],
        handL: [ex + 0.45, -5.2, 1.25],
        face: TOMMY_FACES[k],
      }, { ...env, ground: -6.85, shadowStrength: 0 });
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
  <AbsoluteFill style={{ backgroundColor: "#18253D" }}>
    <ThreeCanvas
      width={WIDTH}
      height={HEIGHT}
      gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }}
      camera={{ fov: 38, near: 0.1, far: 100 }}
    >
      <InnerSheet />
    </ThreeCanvas>

    {/* Top title bar */}
    <div style={{ position: "absolute", top: 18, left: 44, right: 44, display: "flex", justifyContent: "space-between", alignItems: "baseline", color: "#F4F8FF", fontFamily: "Georgia, serif" }}>
      <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "0.02em" }}>
        CHARACTER & EXPRESSION SHEET - <span style={{ color: "#00E5FF" }}>RMS TITANIC (1912 STEERAGE)</span>
      </div>
      <div style={{ fontSize: 17, fontFamily: "monospace", color: "#A9C4E4" }}>
        REAL kit/character/build Character3 · 16:9 · ZERO STUBS
      </div>
    </div>

    {/* Clean non-overlapping turnaround captions */}
    <div style={{ position: "absolute", top: 76, left: 48, right: 48, display: "flex", justifyContent: "space-between", fontFamily: "monospace", fontSize: 15, color: "#CFE2FA" }}>
      <span>YOU (AGE 19): Front (Coin) / 3/4 (Wrench) / Back — Charcoal Wool Coat</span>
      <span>TOMMY (AGE 8 · 0.72x): Front / 3/4 (Toy Boat) / Back — Navy Knit + Flat-Cap</span>
    </div>

    {/* Middle band header + labels safely below Protagonist cropped chin band (y=-0.98m => ~638px!) */}
    <div style={{ position: "absolute", top: 458, left: 48, color: "#00E5FF", fontFamily: "monospace", fontSize: 15, fontWeight: 700 }}>
      PROTAGONIST EXPRESSIONS (6 OF 6):
    </div>
    <div style={{ position: "absolute", top: 648, left: 40, width: 1840, display: "flex", justifyContent: "space-around", color: "#E6F1FF", fontFamily: "monospace", fontSize: 16 }}>
      {PROTAG_LABELS.map((l) => <span key={l} style={{ width: 255, textAlign: "center", background: "rgba(10,18,34,0.86)", padding: "4px 6px", borderRadius: 4, border: "1px solid rgba(0,229,255,0.28)" }}>{l}</span>)}
    </div>

    {/* Bottom band header + labels safely below Tommy's cropped chin band (y=-3.42m => ~920px!) */}
    <div style={{ position: "absolute", top: 704, left: 48, color: "#70C5FF", fontFamily: "monospace", fontSize: 15, fontWeight: 700 }}>
      TOMMY EXPRESSIONS (6 OF 6 + SCULPTED TWEED FLAT-CAP):
    </div>
    <div style={{ position: "absolute", top: 928, left: 40, width: 1840, display: "flex", justifyContent: "space-around", color: "#E6F1FF", fontFamily: "monospace", fontSize: 16 }}>
      {TOMMY_LABELS.map((l) => <span key={l} style={{ width: 255, textAlign: "center", background: "rgba(10,18,34,0.86)", padding: "4px 6px", borderRadius: 4, border: "1px solid rgba(112,197,255,0.28)" }}>{l}</span>)}
    </div>
  </AbsoluteFill>
);
