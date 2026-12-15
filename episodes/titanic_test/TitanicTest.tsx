// titanic_test · REMOTION 16:9 MASTER COMPOSITION (1920x1080, 30 fps, 2250 f = 75.0 s).
// Real ThreeCanvas + real kit/character/build Character3 + real Builder/inkOutline/paintedWood sets!
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { disposeCharacter, type Env } from "../../kit/character/build";
import { buildTitanicCharacter } from "./character_extras";
import { buildNotchedCoin } from "./props_titanic";
import { mountTitanicLights } from "./lights_titanic";
import { buildAllTitanicSets, PLACE_X } from "./sets_titanic";
import { activeCast } from "./acting";
import { camLocal, CAPTION_CARDS, D_SCALE, HEIGHT, shotAt, WIDTH } from "./layout";

export type TitanicTestProps = {
  captions?: boolean;
};

const Inner: React.FC = () => {
  const F = Math.floor(useCurrentFrame());
  const { camera, scene, gl, advance, invalidate } = useThree();
  const cam = camera as THREE.PerspectiveCamera;

  const world = useMemo(() => {
    gl.localClippingEnabled = true;
    const root = new THREE.Group();
    const lights = mountTitanicLights(scene, gl);
    const sets = buildAllTitanicSets(root);
    const chars = new THREE.Group();
    chars.scale.setScalar(D_SCALE);
    root.add(chars);
    scene.add(root);
    return { root, lights, sets, chars };
  }, [scene, gl]);

  const [handle] = useState(() => delayRender("titanic_test init"));
  useEffect(() => {
    advance(performance.now());
    requestAnimationFrame(() => {
      advance(performance.now());
      continueRender(handle);
    });
  }, [handle, advance]);

  const sh = shotAt(F);
  const offX = PLACE_X[sh.place];
  const s = camLocal(F);
  const cp = new THREE.Vector3(s.pos[0] + offX, s.pos[1], s.pos[2]);
  const tp = new THREE.Vector3(s.target[0] + offX, s.target[1], s.target[2]);
  const fwd = tp.clone().sub(cp).normalize();
  const up = new THREE.Vector3(0, 1, 0).applyAxisAngle(fwd, THREE.MathUtils.degToRad(s.roll));

  cam.position.copy(cp);
  cam.up.copy(up);
  cam.lookAt(tp);
  cam.fov = s.fov;
  cam.near = 0.04;
  cam.far = 250;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();

  const mood = world.lights.apply(sh.place, cam, tp);
  const { sets } = world;
  const t = F / 30;

  // Deterministic per-frame set animation (swaying cabin, flickering lantern, embers, toy wheels, coin spin, cyan scans!)
  sets.vitrineWatch.rotation.z = 0.04 + Math.sin(t * 0.4) * 0.02;

  // Boiler embers gently rising
  const ep = sets.boilerEmbers.geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < ep.count; i++) {
    const baseY = ((i * 29) % 100) / 22;
    ep.setY(i, (baseY + t * (0.45 + (i % 5) * 0.08)) % 4.6);
  }
  ep.needsUpdate = true;

  // Cabin ship roll sway (±2.1 deg!) + swaying gimbal brass oil lantern + warm 2400K flame flicker
  const rollRad = sh.place === "cabin" && sh.id !== "B07" ? Math.sin(t * 0.85) * 0.032 : 0;
  sets.cabinSway.rotation.z = rollRad;
  sets.lanternPivot.rotation.z = -rollRad * 1.4 + Math.sin(t * 2.1) * 0.045;
  const flick = 0.92 + 0.08 * Math.sin(F * 0.9) + 0.05 * Math.cos(F * 1.7);
  sets.lanternFlame.scale.set(0.75 * flick, 1.55 * (0.95 + 0.1 * Math.sin(F * 1.3)), 0.75 * flick);
  sets.lanternPoint.intensity = 6.2 * flick;

  // Tommy's wooden toy boat wheel spin!
  const wheelSpin = sh.id === "B09" ? t * 4.8 : t * 0.6;
  sets.toyWheels.forEach((w) => {
    w.rotation.z = wheelSpin;
  });

  // Cold breath vapor drifting beside Tommy during B08–B11
  sets.breathPuff.visible = sh.id === "B08" || sh.id === "B10" || sh.id === "B11";
  sets.breathPuff.position.set(1.04 - Math.sin(t * 1.4) * 0.03, 1.1 + (t % 2.4) * 0.04, -0.2);
  sets.breathPuff.children.forEach((ch, idx) => {
    const mat = (ch as THREE.Mesh).material as THREE.MeshBasicMaterial;
    const phase = ((t * 0.7 + idx * 0.25) % 1);
    mat.opacity = 0.36 * Math.sin(phase * Math.PI);
    ch.position.x = -phase * 0.16;
    ch.position.y = phase * 0.08;
  });

  // Spinning notched brass coin & expanding electric #00E5FF IQ pulse ring in B13!
  const isFlip = sh.id === "B13";
  sets.spinCoin.visible = isFlip;
  sets.iqPulseRing.visible = isFlip;
  if (isFlip) {
    const u = (F - sh.a) / Math.max(1, sh.b - sh.a);
    sets.spinCoin.position.set(-0.78, 1.38 + Math.sin(u * Math.PI) * 0.08, 0.34);
    sets.spinCoin.rotation.set(u * Math.PI * 6.5, u * Math.PI * 2.2, 0.28);
    const ringMat = sets.iqPulseRing.material as THREE.MeshBasicMaterial;
    sets.iqPulseRing.position.set(-0.78, 1.42, 0.3);
    const pulse = Math.max(0, Math.min(1, (u - 0.15) / 0.85));
    sets.iqPulseRing.scale.setScalar(0.55 + pulse * 2.4);
    ringMat.opacity = pulse > 0 ? (1 - pulse * 0.65) * 0.92 : 0;
  }

  // Cyan #00E5FF IQ wireframe cabin overlay in B14 & B16!
  sets.wireframeOverlay.visible = sh.id === "B14" || sh.id === "B16";
  sets.overheadMiniCutaway.visible = sh.id === "B16";
  sets.cabinCeiling.visible = sh.id !== "B16"; // reveal glowing decks directly above their heads!
  if (sh.id === "B16") {
    sets.overheadMiniCutaway.rotation.y = (t - 70.7) * 0.25;
  }

  // Hero 3D Titanic Cutaway animation (B02 crisis & B15 blueprint orbit — keep scanRing HORIZONTAL via rotation.y!)
  sets.heroCutaway.group.rotation.y = sh.id === "B02" ? -0.18 + Math.sin(t * 0.4) * 0.05 : -0.35 + (t - 65) * 0.14;
  sets.heroCutaway.scanRing.rotation.y = t * 0.4;
  const fPulse = 0.55 + 0.45 * Math.sin(t * 6.5);
  (sets.heroCutaway.fracture.material as THREE.MeshBasicMaterial).opacity = sh.id === "B02" ? 0.55 + 0.45 * fPulse : 0.28;
  sets.icebergShard.visible = sh.id === "B02";

  // Position character group inside active set
  world.chars.position.set(offX, 0, 0);
  world.chars.rotation.z = sh.place === "cabin" ? rollRad : 0;
  world.chars.updateMatrixWorld(true);

  const camD = world.chars.worldToLocal(cam.position.clone());
  const qInv = world.chars.getWorldQuaternion(new THREE.Quaternion()).invert();
  const keyD = new THREE.Vector3(...mood.sunDir).applyQuaternion(qInv);
  const lanternLocal = world.chars.worldToLocal(sets.lanternPoint.getWorldPosition(new THREE.Vector3()));
  const lamps = sh.place === "cabin"
    ? [{ pos: [lanternLocal.x, lanternLocal.y, lanternLocal.z] as [number, number, number], color: "#FFB661", strength: 1.15 * flick, reach: 5.5 / D_SCALE }]
    : sh.place === "museum"
      ? [{ pos: [0, 1.66 / D_SCALE, 0.12 / D_SCALE] as [number, number, number], color: "#FFE6BF", strength: 0.75, reach: 4.0 / D_SCALE }]
      : [];

  const env: Env = {
    cam: [camD.x, camD.y, camD.z],
    light: [keyD.x, keyD.y, keyD.z],
    shadow: mood.charShadow,
    shadowStrength: mood.charShadowStrength,
    shadowLength: 1.15,
    site: world.lights.siteFor(sh.place, lamps),
  };

  useLayoutEffect(() => {
    const cast = activeCast(F);
    const gs = cast.map((c) => {
      const coinProp = c.withHandCoin ? buildNotchedCoin(1.25) : undefined;
      return buildTitanicCharacter(c.def, c.pose, env, {
        iqGlow: c.iqGlow,
        prop: coinProp,
        propHand: "R",
        propOffset: [0.06, 0.12, 0.08],
        propRot: [0.2, 0.35, 0.1],
      });
    });
    gs.forEach((g) => world.chars.add(g));
    invalidate();
    return () => {
      gs.forEach((g) => {
        world.chars.remove(g);
        disposeCharacter(g);
      });
    };
  });

  return null;
};

/** Clean cinematic 16:9 bottom-safe subtitle bar (zero overlap with faces or props). */
const Captions: React.FC = () => {
  const F = Math.floor(useCurrentFrame());
  const card = CAPTION_CARDS.find((c) => F >= c.a && F <= c.b);
  if (!card) return null;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 44,
        left: 0,
        width: WIDTH,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 34,
          fontWeight: 700,
          color: "#F8FAFC",
          background: "rgba(12, 20, 36, 0.68)",
          padding: "10px 26px",
          borderRadius: 8,
          border: "1px solid rgba(0, 229, 255, 0.28)",
          maxWidth: 1520,
          textAlign: "center",
          textShadow: "0 2px 6px rgba(0,0,0,0.8)",
        }}
      >
        {card.text}
      </div>
    </div>
  );
};

export const TitanicTest: React.FC<TitanicTestProps> = ({ captions = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#141D2E" }}>
    <ThreeCanvas
      width={WIDTH}
      height={HEIGHT}
      shadows
      gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }}
      camera={{ fov: 46, near: 0.04, far: 250 }}
    >
      <Inner />
    </ThreeCanvas>
    {/* Subtle cinematic vignette */}
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse 88% 82% at 50% 48%, rgba(0,0,0,0) 64%, rgba(8,12,24,0.34) 100%)",
        pointerEvents: "none",
      }}
    />
    {captions && <Captions />}
  </AbsoluteFill>
);
