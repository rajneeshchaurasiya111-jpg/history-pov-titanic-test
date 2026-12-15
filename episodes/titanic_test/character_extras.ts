// titanic_test · CHARACTER EXTRAS: attaches custom 1912 brown tweed flat-cap (Tommy), scuffed leather lace-up boots,
// electric #00E5FF cyan IQ neural eye-glint (Protagonist B14), and hand-anchored props (0 px floating gap!).
// All transforms derive directly from buildCharacter()'s solved Joints + kit build.ts head plane math.
import * as THREE from "three";
import { buildCharacter, type Env } from "../../kit/character/build";
import { inkMat, INK } from "../../kit/character/paint";
import type { Joints, Pose3 } from "../../kit/character/skeleton";
import type { TitanicCastDef } from "./cast";
import { tweedCapMat } from "./materials_titanic";

export interface TitanicCharExtras {
  iqGlow?: number; // 0..1 electric #00E5FF cyan neural eye-glint halo!
  prop?: THREE.Object3D;
  propHand?: "R" | "L";
  propOffset?: [number, number, number];
  propRot?: [number, number, number];
}

/** Build sculpted 1912 brown tweed newsboy flat-cap in head-local D coordinates. */
function makeTweedFlatCap(): THREE.Group {
  const g = new THREE.Group();
  const tweed = tweedCapMat();
  const inner = inkMat(INK, THREE.BackSide);
  const dark = new THREE.MeshStandardMaterial({ color: "#3A291F", roughness: 0.88, metalness: 0 });

  // Soft wide newsboy crown tilted slightly forward
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.56, 28, 18), tweed);
  crown.scale.set(1.02, 0.36, 1.14);
  crown.position.set(0, 0.36, -0.02);
  crown.rotation.x = -0.1;
  const crownInk = new THREE.Mesh(new THREE.SphereGeometry(0.595, 24, 14), inner);
  crownInk.scale.copy(crown.scale);
  crownInk.position.copy(crown.position);
  crownInk.rotation.copy(crown.rotation);

  // Curved front visor brim peeking above Tommy's vulnerable eyes
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.055, 24, 1, false, -Math.PI * 0.48, Math.PI * 0.96), dark);
  brim.scale.set(1.0, 1.0, 0.65);
  brim.position.set(0, 0.255, 0.34);
  brim.rotation.x = 0.2;

  const brimInk = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.51, 0.085, 24, 1, false, -Math.PI * 0.48, Math.PI * 0.96), inner);
  brimInk.scale.copy(brim.scale);
  brimInk.position.copy(brim.position);
  brimInk.rotation.copy(brim.rotation);

  // Crown fabric button
  const btn = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), dark);
  btn.position.set(0, 0.55, -0.03);

  g.add(crownInk, crown, brimInk, brim, btn);
  return g;
}

/** Build scuffed muddy leather lace-up boot caps seated cleanly around ankle/toe strokes. */
function addBoots(g: THREE.Group, jt: Joints, isTommy: boolean) {
  const leather = new THREE.MeshStandardMaterial({ color: isTommy ? "#38281D" : "#2D2119", roughness: 0.78, metalness: 0.05 });
  const mud = new THREE.MeshStandardMaterial({ color: "#4D3B2C", roughness: 0.95, metalness: 0 });
  const ink = inkMat(INK, THREE.BackSide);

  for (const [ank, toe] of [[jt.ankleR, jt.toeR], [jt.ankleL, jt.toeL]] as const) {
    const dir = toe.clone().sub(ank);
    const len = dir.length();
    if (len < 1e-4) continue;
    const mid = ank.clone().lerp(toe, 0.45);
    const bootG = new THREE.Group();
    bootG.position.copy(mid);
    bootG.lookAt(toe.clone().add(new THREE.Vector3(0, 0.02, 0)));

    const sole = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), leather);
    sole.scale.set(0.85, 0.72, 1.85);
    const soleInk = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), ink);
    soleInk.scale.copy(sole.scale);
    const scuff = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mud);
    scuff.scale.set(0.9, 0.4, 0.9);
    scuff.position.set(0, -0.035, 0.08);
    bootG.add(soleInk, sole, scuff);
    g.add(bootG);
  }
}

/** Build electric #00E5FF cyan neural eye-glint discs matching build.ts face plane math. */
function addIqEyeGlint(g: THREE.Group, jt: Joints, pose: Pose3, env: Env, intensity: number) {
  const cam = new THREE.Vector3(...env.cam);
  const toCam = cam.clone().sub(jt.head);
  const dist = toCam.length();
  toCam.normalize();
  const BIAS = 0.42, kc = 1 - BIAS / dist, AHEAD = 0.585;
  const dCam = Math.max(dist - (BIAS + AHEAD), Math.min(0.19, 0.6 * kc * (dist - 0.52)));
  const kf = dCam / dist;

  const headTurn = pose.head?.turn ?? pose.turn;
  const camAz = Math.atan2(toCam.x, toCam.z);
  let rel = headTurn - camAz;
  rel = Math.atan2(Math.sin(rel), Math.cos(rel));
  const a = Math.abs(rel), sg = Math.sign(rel);
  if (a >= 2.1) return;

  const K = 0.5, G60 = Math.PI / 3, G90 = Math.PI / 2;
  const slide = a <= G60 ? K * Math.sin(a) : a <= G90 ? 0.433 + 0.42 * ((a - G60) / (G90 - G60)) : 0.853 + 0.17 * ((a - G90) / (Math.PI / 4));
  const comp = Math.max(0.3, 1 - K * Math.min(1, a <= Math.PI / 2 ? Math.sin(a) : 1 + (a - Math.PI / 2)));
  const dx = (sg * slide) / 2, ey = (pose.face.eyesY ?? 0) + (pose.head?.faceY ?? 0), sep = 0.285 * comp;

  const yf = jt.headAxis.clone().addScaledVector(toCam, -jt.headAxis.dot(toCam)).normalize();
  const xf = new THREE.Vector3().crossVectors(yf, toCam);
  const center = jt.head.clone().addScaledVector(toCam, dist - dCam);
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xf, yf, toCam));

  // Radial cyan glow texture
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const rg = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  rg.addColorStop(0, `rgba(220,255,255,${0.95 * intensity})`);
  rg.addColorStop(0.28, `rgba(0,229,255,${0.9 * intensity})`);
  rg.addColorStop(0.65, `rgba(0,180,255,${0.32 * intensity})`);
  rg.addColorStop(1, "rgba(0,180,255,0)");
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });

  for (const side of [-1, 1]) {
    const ex = dx + (side * sep) / 2;
    const eyePos = center.clone().addScaledVector(xf, ex * kf).addScaledVector(yf, -ey * kf);
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.24 * kf, 0.24 * kf), mat);
    halo.position.copy(eyePos);
    halo.quaternion.copy(q);
    halo.renderOrder = 8;
    g.add(halo);
  }
  const trash = (g.userData.trash ?? []) as { dispose: () => void }[];
  trash.push(tex, mat);
  g.userData.trash = trash;
}

/** Build a real kit/character Character3 with Titanic period headgear, boots, cyan eye glint, and anchored hand prop. */
export function buildTitanicCharacter(
  def: TitanicCastDef,
  pose: Pose3,
  env: Env,
  extras?: TitanicCharExtras
): THREE.Group {
  const g = buildCharacter(pose, def.style, env);
  const jt = g.userData.joints as Joints;

  // Scuffed leather lace-up boots wrapping the ankle-toe hook strokes
  addBoots(g, jt, def.id === "tommy");

  // Tommy's sculpted brown tweed flat-cap matched exactly to build.ts head transform!
  if (def.hasFlatCap) {
    const cam = new THREE.Vector3(...env.cam);
    const toCam = cam.clone().sub(jt.head);
    const dist = toCam.length();
    toCam.normalize();
    const BIAS = 0.42, kc = 1 - BIAS / dist;
    const headTurn = pose.head?.turn ?? pose.turn;
    const cap = makeTweedFlatCap();
    cap.position.copy(jt.head).addScaledVector(toCam, BIAS);
    cap.scale.setScalar(kc);
    cap.quaternion
      .setFromUnitVectors(new THREE.Vector3(0, 1, 0), jt.headAxis)
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), headTurn));
    // Important: since buildCharacter rescales g for size (e.g. Tommy 0.72), adding inside g auto-scales cleanly!
    g.add(cap);
  }

  // Cyan #00E5FF IQ neural eye-glint during B14 & CharacterSheet!
  if (extras?.iqGlow && extras.iqGlow > 0.02) {
    addIqEyeGlint(g, jt, pose, env, extras.iqGlow);
  }

  // Anchored hand prop (0 px floating gap — directly at solved hand joint in D coordinates!)
  if (extras?.prop) {
    const hp = extras.propHand === "L" ? jt.handL : jt.handR;
    extras.prop.position.copy(hp);
    if (extras.propOffset) {
      extras.prop.position.x += extras.propOffset[0];
      extras.prop.position.y += extras.propOffset[1];
      extras.prop.position.z += extras.propOffset[2];
    }
    if (extras.propRot) extras.prop.rotation.set(...extras.propRot);
    g.add(extras.prop);
  }

  return g;
}
