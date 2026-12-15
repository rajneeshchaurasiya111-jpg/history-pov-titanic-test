// titanic_full · v4 HYBRID STUDIO COMPOSITION (1920x1080, 30 fps, 21,774 f = 12:06!).
// Features: bespoke 2D Mastermind cards (jet-black #0A0A0D hands/#0D0D10 ink, sleeved arms, 5 hand swaps),
// 3-map PBR worlds, animated ocean/clouds, subtle BG LensBlur DOF & borderless floating pop-up text!
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCharacterCardV4 } from "./character_v4";
import { buildAllFullSets, PLACE_X, type FullPlace } from "./sets_full";
import { HEIGHT, KEY_SCENES, sceneAtFrame, WIDTH, type SceneKey } from "./timeline_full";

export type TitanicFullProps = {
  captions?: boolean;
  /** Optional direct key scene index (0..31) for blazing-fast contact sheet stills! */
  sceneIndex?: number;
};

const MOOD_BG: Record<FullPlace, string> = {
  museum: "#202D46", boiler: "#3A221E", cabin: "#232F4A", corridor: "#242D42",
  boat_deck: "#122444", bridge: "#1C2942", brig: "#1B2638", lounge: "#2E2832",
  collapsible: "#13233F", stern: "#11223E", ocean: "#0F203B", carpathia: "#526685",
};

const InnerScene: React.FC<{ sceneKey: SceneKey }> = ({ sceneKey }) => {
  const F = Math.floor(useCurrentFrame());
  const { camera, scene, gl, advance, invalidate } = useThree();
  const cam = camera as THREE.PerspectiveCamera;

  const world = useMemo(() => {
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = 1.15;
    gl.shadowMap.enabled = true;
    const root = new THREE.Group();
    const sets = buildAllFullSets(root);
    const hemi = new THREE.HemisphereLight("#9ABCF0", "#4A3C38", 1.25);
    const sun = new THREE.DirectionalLight("#FFE8C8", 1.45);
    sun.position.set(5, 8, 6);
    scene.add(root, hemi, sun);
    const charLayer = new THREE.Group();
    scene.add(charLayer);
    return { sets, hemi, sun, charLayer };
  }, [scene, gl]);

  const [handle] = useState(() => delayRender("titanic_full init"));
  useEffect(() => {
    advance(performance.now());
    requestAnimationFrame(() => {
      advance(performance.now());
      continueRender(handle);
    });
  }, [handle, advance]);

  const offX = PLACE_X[sceneKey.place];
  const t = sceneKey.tSec + F / 30;
  // Subtle continuous camera push-in drift (ref-matched 1.00 -> 1.04!)
  const drift = sceneKey.fov * (1 - Math.min(0.04, (F % 120) / 3000));

  const cp = new THREE.Vector3(sceneKey.pos[0] + offX, sceneKey.pos[1], sceneKey.pos[2]);
  const tp = new THREE.Vector3(sceneKey.target[0] + offX, sceneKey.target[1], sceneKey.target[2]);
  const fwd = tp.clone().sub(cp).normalize();
  const up = new THREE.Vector3(0, 1, 0).applyAxisAngle(fwd, THREE.MathUtils.degToRad(sceneKey.roll ?? 0));

  cam.position.copy(cp);
  cam.up.copy(up);
  cam.lookAt(tp);
  cam.fov = drift;
  cam.near = 0.05;
  cam.far = 300;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();

  scene.background = new THREE.Color(MOOD_BG[sceneKey.place]);
  scene.fog = new THREE.Fog(MOOD_BG[sceneKey.place], 8, 55);

  // D3 FIX: Show ONLY the active set (prevents sky dome radius overlap & speeds render up!)
  for (const key of Object.keys(world.sets.groups) as FullPlace[]) {
    world.sets.groups[key].visible = key === sceneKey.place;
  }
  // Animate real ocean waves, porthole waves & drifting cloud sky shaders!
  for (const m of world.sets.animatedOceans) {
    const sh = m.material as THREE.ShaderMaterial;
    if (sh.uniforms?.uTime) sh.uniforms.uTime.value = t;
  }
  for (const m of world.sets.animatedSkies) {
    const sh = m.material as THREE.ShaderMaterial;
    if (sh.uniforms?.uTime) sh.uniforms.uTime.value = t;
  }
  world.sets.cabinWire.visible = !!sceneKey.wireframe;
  world.sets.spinCoin.visible = !!sceneKey.showCoin;

  useLayoutEffect(() => {
    const layer = world.charLayer;
    while (layer.children.length) {
      const ch = layer.children[0];
      layer.remove(ch);
      if (ch.userData.dispose) ch.userData.dispose();
    }
    for (const sc of sceneKey.chars) {
      const card = buildCharacterCardV4(sc, sc.height ?? 1.66);
      card.position.set(sc.x + offX, sc.y, sc.z);
      // Billboard cleanly around Y axis toward camera!
      card.lookAt(cp.x, sc.y, cp.z);
      layer.add(card);
    }
    invalidate();
  }, [world, sceneKey, offX, cp.x, cp.z, invalidate]);

  return null;
};

/** Borderless floating kinetic pop-up text ONLY (ZERO solid filled boxes, ZERO rectangular borders!). */
const Popups: React.FC<{ sceneKey: SceneKey }> = ({ sceneKey }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {sceneKey.popups.map((p, i) => (
      <React.Fragment key={i}>
        {p.dotX !== undefined && p.dotY !== undefined && (
          <svg width={WIDTH} height={HEIGHT} style={{ position: "absolute", inset: 0 }}>
            <line
              x1={`${p.dotX}%`} y1={`${p.dotY}%`}
              x2={`${p.x + 2}%`} y2={`${p.y + 2}%`}
              stroke={p.color ?? "#00E5FF"} strokeWidth={2.5} strokeOpacity={0.85}
            />
            <circle cx={`${p.dotX}%`} cy={`${p.dotY}%`} r={7} fill={p.color ?? "#00E5FF"} />
          </svg>
        )}
        <div
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            color: p.color ?? "#00E5FF",
            fontFamily: "Arial Black, 'Segoe UI', sans-serif",
            fontSize: 38,
            fontWeight: 900,
            letterSpacing: "0.06em",
            // BORDERLESS! Pure text + razor-crisp dark halo shadow (ZERO fill box, ZERO border!)
            textShadow: "0 2px 6px rgba(0,0,0,0.98), 0 0 12px rgba(0,0,0,0.92), 0 0 18px rgba(0,229,255,0.42)",
          }}
        >
          {p.text}
        </div>
      </React.Fragment>
    ))}
  </AbsoluteFill>
);

export const TitanicFull: React.FC<TitanicFullProps> = ({ captions = true, sceneIndex }) => {
  const F = Math.floor(useCurrentFrame());
  const sk = sceneIndex !== undefined ? KEY_SCENES[Math.max(0, Math.min(KEY_SCENES.length - 1, sceneIndex))] : sceneAtFrame(F);

  return (
    <AbsoluteFill style={{ backgroundColor: MOOD_BG[sk.place] }}>
      <ThreeCanvas
        width={WIDTH}
        height={HEIGHT}
        shadows
        gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }}
        camera={{ fov: 46, near: 0.05, far: 300 }}
      >
        <InnerScene sceneKey={sk} />
      </ThreeCanvas>

      {/* Subtle reference-style edge LensBlur/DOF depth vignette on CU/OTS shots! */}
      {sk.dofPx && sk.dofPx > 0 ? (
        <AbsoluteFill
          style={{
            backdropFilter: `blur(${sk.dofPx}px)`,
            WebkitMaskImage: "radial-gradient(ellipse 58% 66% at 50% 48%, rgba(0,0,0,0) 48%, rgba(0,0,0,1) 100%)",
            maskImage: "radial-gradient(ellipse 58% 66% at 50% 48%, rgba(0,0,0,0) 48%, rgba(0,0,0,1) 100%)",
            pointerEvents: "none",
          }}
        />
      ) : null}

      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 88% 82% at 50% 48%, rgba(0,0,0,0) 64%, rgba(8,12,24,0.3) 100%)",
          pointerEvents: "none",
        }}
      />

      <Popups sceneKey={sk} />

      {captions && (
        <div
          style={{
            position: "absolute",
            bottom: 42,
            left: 0,
            width: WIDTH,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: "Arial Black, sans-serif",
              fontSize: 36,
              fontWeight: 900,
              color: "#FFFFFF",
              WebkitTextStroke: "3px #0D0D10",
              textShadow: "0 4px 14px rgba(0,0,0,0.88)",
              textAlign: "center",
              maxWidth: 1520,
            }}
          >
            {sk.subtitle}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
