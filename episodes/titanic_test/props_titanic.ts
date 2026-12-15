// titanic_test · MULTI-PART 3D HERO PROPS (zero boxy stand-ins, real Builder + inkOutline + procedural PBR).
import * as THREE from "three";
import { Builder } from "../../kit/builder";
import { roundedBox } from "../../kit/materials";
import { inkOutline } from "../../kit/ink";
import {
  boilerGaugeMat,
  calendarPlateMat,
  carvedWoodMat,
  coinFaceMat,
  darkRivetedIronMat,
  hudCardMat,
  museumPlaqueMat,
  pocketWatchDialMat,
  tarnishedBrassMat,
} from "./materials_titanic";

export interface PocketWatchObj { group: THREE.Group; watch: THREE.Group }

/** Antique rusted North Atlantic pocket watch (radius ~0.11 m for museum macro readability). */
export function buildPocketWatch(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const brass = tarnishedBrassMat("#AD833D");
  const rust = new THREE.MeshStandardMaterial({ color: "#6E4326", roughness: 0.78, metalness: 0.35 });
  const R = 0.11;

  // Main body casing (bevelled cylinder)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.96, 0.036, 40), brass);
  body.rotation.x = Math.PI / 2;
  body.castShadow = true;
  g.add(body);

  // Outer stepped rim + rust patina band
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(R, 0.012, 12, 44), brass);
  bezel.position.z = 0.016;
  g.add(bezel);
  const backRim = new THREE.Mesh(new THREE.TorusGeometry(R * 0.96, 0.011, 10, 40), rust);
  backRim.position.z = -0.016;
  g.add(backRim);

  // Roman enamel dial stopped at 2:20 AM
  const dial = new THREE.Mesh(new THREE.CircleGeometry(R * 0.9, 44), pocketWatchDialMat());
  dial.position.z = 0.019;
  g.add(dial);

  // Cracked translucent glass crystal lens
  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(R * 0.93, 28, 16, 0, Math.PI * 2, 0, 0.42),
    new THREE.MeshStandardMaterial({ color: "#C8DCF0", transparent: true, opacity: 0.24, roughness: 0.12, metalness: 0.15, depthWrite: false })
  );
  glass.rotation.x = Math.PI / 2;
  glass.scale.set(1, 0.35, 1);
  glass.position.z = 0.011;
  g.add(glass);

  // Hinged open front lid (swung open ~112 deg at top-left)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(-R * 0.98, 0, 0.016);
  lidPivot.rotation.y = -1.92;
  const lidDisc = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.98, R * 0.98, 0.008, 36), brass);
  lidDisc.rotation.x = Math.PI / 2;
  lidDisc.position.set(R * 0.98, 0, 0);
  const lidRim = new THREE.Mesh(new THREE.TorusGeometry(R * 0.98, 0.007, 10, 36), rust);
  lidRim.position.set(R * 0.98, 0, 0);
  lidPivot.add(lidDisc, lidRim);
  g.add(lidPivot);

  // Winding stem + knurled crown + hanging bow ring
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.019, 0.036, 16), brass);
  stem.position.set(0, R + 0.014, 0);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.018, 18), rust);
  crown.position.set(0, R + 0.036, 0);
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.007, 10, 28), brass);
  bow.position.set(0, R + 0.068, 0);
  g.add(stem, crown, bow);

  // Coiled antique brass watch chain draping onto pedestal
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    pts.push(new THREE.Vector3(
      Math.sin(t * 4.5) * 0.09 + t * 0.16,
      R + 0.09 - t * 0.25,
      -0.015 + Math.cos(t * 5.2) * 0.02
    ));
  }
  const chain = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.0055, 8, false), brass);
  g.add(chain);

  g.scale.setScalar(scale);
  return g;
}

/** 21st-century museum glass pedestal vitrine housing the pocket watch + artifact plaque. */
export function buildMuseumVitrine(): { group: THREE.Group; watch: THREE.Group } {
  const g = new THREE.Group();
  const B = new Builder();
  const darkMetal = new THREE.MeshStandardMaterial({ color: "#1C2330", roughness: 0.34, metalness: 0.72 });
  const plinthMat = new THREE.MeshStandardMaterial({ color: "#222938", roughness: 0.28, metalness: 0.18 });
  const velvet = new THREE.MeshStandardMaterial({ color: "#1B2846", roughness: 0.96, metalness: 0 });
  const brass = tarnishedBrassMat("#C29A4E");

  // Pedestal base (floor y=0 -> top y=1.08)
  B.box(0.96, 0.08, 0.96, darkMetal, 0, 0.04, 0, 0.01);
  B.box(0.84, 0.94, 0.84, plinthMat, 0, 0.55, 0, 0.016);
  B.box(0.92, 0.06, 0.92, brass, 0, 1.05, 0, 0.008);
  // Corner thin bronze glass-case frame posts
  for (const sx of [-0.4, 0.4]) for (const sz of [-0.4, 0.4]) {
    B.cyl(0.012, 0.68, darkMetal, sx, 1.42, sz, [0, 0, 0], 10);
  }
  // Top frame cap
  B.box(0.84, 0.032, 0.84, darkMetal, 0, 1.77, 0, 0.006);
  g.add(B.done(true));

  // Slanted navy velvet cushion stand inside vitrine (top edge ~1.22 m)
  const stand = new THREE.Mesh(roundedBox(0.38, 0.14, 0.30, 0.018), velvet);
  stand.position.set(0, 1.15, -0.04);
  stand.rotation.x = 0.24;
  g.add(stand);

  // Hero pocket watch perched cleanly ON TOP of velvet cushion (ZERO clipping!)
  const watch = buildPocketWatch(1.0);
  watch.position.set(0, 1.335, 0.055);
  watch.rotation.set(-0.28, 0.10, 0.04);
  g.add(watch);

  // Engraved artifact plaque facing viewer
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.145, 0.014), museumPlaqueMat());
  plaque.position.set(0, 1.09, 0.34);
  plaque.rotation.x = -0.58;
  g.add(plaque);

  // Glass enclosure panes (subtle reflective rim, zero milky opacity!)
  const glassMat = new THREE.MeshStandardMaterial({
    color: "#BBD9FF",
    transparent: true,
    opacity: 0.12,
    roughness: 0.08,
    metalness: 0.2,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const glassBox = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.66, 0.8), glassMat);
  glassBox.position.set(0, 1.42, 0);
  glassBox.userData.noInk = true;
  g.add(glassBox);

  // Dedicated warm-white spotlight inside top hood illuminating the watch
  const spotBulb = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.07, 0.02, 18),
    new THREE.MeshBasicMaterial({ color: "#FFF3D8", toneMapped: false })
  );
  spotBulb.position.set(0, 1.74, 0.02);
  g.add(spotBulb);
  const pt = new THREE.PointLight("#FFE7B8", 3.6, 3.2, 2);
  pt.position.set(0, 1.66, 0.12);
  g.add(pt);

  return { group: g, watch };
}

/** Enamel porcelain washbasin + curved brass faucet + bolted "APRIL 14, 1912" brass calendar plate. */
export function buildWashbasinAndCalendar(): THREE.Group {
  const g = new THREE.Group();
  const porcelain = new THREE.MeshStandardMaterial({ color: "#DCD7CC", roughness: 0.28, metalness: 0.04 });
  const iron = darkRivetedIronMat(1, 1, "#3A424D");
  const brass = tarnishedBrassMat("#BE9546");

  // Backplate mounted flush against bulkhead (local z = 0)
  const B = new Builder();
  B.box(0.56, 0.42, 0.03, porcelain, 0, 0.96, 0.015, 0.01);
  // Basin bowl outer & drain pipe underneath
  B.box(0.54, 0.16, 0.36, porcelain, 0, 0.72, 0.19, 0.035);
  B.cyl(0.024, 0.45, iron, 0, 0.42, 0.18, [0, 0, 0], 14);
  B.cyl(0.036, 0.08, brass, 0, 0.62, 0.18, [0, 0, 0], 14);
  // Side support iron brackets
  for (const sx of [-0.21, 0.21]) {
    B.box(0.03, 0.18, 0.24, iron, sx, 0.61, 0.12, 0.005, [0.35, 0, 0]);
  }
  // Faucet handles
  for (const sx of [-0.1, 0.1]) {
    B.cyl(0.016, 0.05, brass, sx, 0.84, 0.06, [0, 0, 0], 12);
    B.box(0.05, 0.012, 0.014, brass, sx, 0.87, 0.06, 0.003);
  }
  g.add(B.done(true));

  // Curved swan-neck brass faucet spout
  const spoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.8, 0.04),
    new THREE.Vector3(0, 0.94, 0.05),
    new THREE.Vector3(0, 0.96, 0.14),
    new THREE.Vector3(0, 0.88, 0.18),
  ]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(spoutCurve, 24, 0.014, 12, false), brass));

  // Recessed interior basin water meniscus (subtle blue-slate sheen)
  const water = new THREE.Mesh(
    new THREE.CircleGeometry(0.16, 24).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: "#394D61", roughness: 0.12, metalness: 0.35 })
  );
  water.scale.set(1.25, 1, 0.72);
  water.position.set(0, 0.805, 0.2);
  g.add(water);

  // Bolted tarnished brass calendar plate "APRIL 14, 1912" directly beside/above washbasin
  const plateFrame = new THREE.Mesh(roundedBox(0.54, 0.285, 0.022, 0.006), brass);
  plateFrame.position.set(0.38, 1.24, 0.02);
  g.add(plateFrame);
  const plateFace = new THREE.Mesh(new THREE.PlaneGeometry(0.51, 0.255), calendarPlateMat());
  plateFace.position.set(0.38, 1.24, 0.033);
  g.add(plateFace);

  inkOutline(g, { width: 0.005, min: 0.8, max: 2.2 });
  return g;
}

/** Swaying gimbal brass maritime oil lantern (2400K warm flickering flame). */
export function buildOilLantern(): { group: THREE.Group; flame: THREE.Mesh; point: THREE.PointLight } {
  const g = new THREE.Group();
  const brass = tarnishedBrassMat("#C79846");
  const dark = new THREE.MeshStandardMaterial({ color: "#2D2520", roughness: 0.55, metalness: 0.65 });

  // Pivot origin is at ceiling mount (y=0); lantern hangs down ~0.46 m
  const B = new Builder();
  B.cyl(0.055, 0.035, dark, 0, -0.02, 0, [0, 0, 0], 16);
  B.cyl(0.012, 0.2, brass, 0, -0.12, 0, [0, 0, 0], 10);
  // Top reflector hood
  B.cyl(0.11, 0.04, brass, 0, -0.25, 0, [0, 0, 0], 20, 0.05);
  // Bottom oil reservoir bowl
  B.cyl(0.075, 0.065, brass, 0, -0.45, 0, [0, 0, 0], 20, 0.088);
  B.cyl(0.092, 0.018, dark, 0, -0.485, 0, [0, 0, 0], 20);
  // 4 protective cage rods around chimney
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    B.cyl(0.006, 0.19, brass, Math.cos(a) * 0.082, -0.35, Math.sin(a) * 0.082, [0, 0, 0], 8);
  }
  g.add(B.done(true));

  // Glass chimney cylinder
  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.062, 0.16, 18),
    new THREE.MeshStandardMaterial({ color: "#FFE8BA", transparent: true, opacity: 0.28, roughness: 0.15, depthWrite: false })
  );
  glass.position.set(0, -0.35, 0);
  glass.userData.noInk = true;
  g.add(glass);

  // Glowing 2400K oil flame teardrop
  const flame = new THREE.Mesh(
    new THREE.SphereGeometry(0.026, 14, 12),
    new THREE.MeshBasicMaterial({ color: "#FFCF70", toneMapped: false })
  );
  flame.scale.set(0.75, 1.55, 0.75);
  flame.position.set(0, -0.365, 0);
  g.add(flame);

  const point = new THREE.PointLight("#FFAD52", 6.2, 6.2, 1.8);
  point.position.set(0, -0.36, 0);
  point.castShadow = false;
  g.add(point);

  return { group: g, flame, point };
}

/** Tommy's hand-carved unpainted wooden toy boat with 4 spinning wooden wheels on iron axles! */
export function buildToyBoat(scale = 1): { group: THREE.Group; wheels: THREE.Object3D[] } {
  const g = new THREE.Group();
  const wood = carvedWoodMat();
  const trimWood = new THREE.MeshStandardMaterial({ color: "#B88A56", roughness: 0.82, metalness: 0 });
  const darkPaint = new THREE.MeshStandardMaterial({ color: "#3A312A", roughness: 0.75, metalness: 0.15 });
  const iron = new THREE.MeshStandardMaterial({ color: "#434A55", roughness: 0.52, metalness: 0.7 });

  // Carved tapered boat hull via Shape + ExtrudeGeometry (length ~0.46 m along X)
  const sh = new THREE.Shape();
  sh.moveTo(-0.22, -0.068);
  sh.lineTo(0.11, -0.068);
  sh.quadraticCurveTo(0.21, -0.04, 0.25, 0);
  sh.quadraticCurveTo(0.21, 0.04, 0.11, 0.068);
  sh.lineTo(-0.22, 0.068);
  sh.quadraticCurveTo(-0.245, 0, -0.22, -0.068);

  const hullGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.072, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.008, bevelSegments: 2 });
  hullGeo.rotateX(-Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, wood);
  hull.position.y = 0.042;
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);

  // Carved deckhouse & twin miniature raked funnels + mast
  const B = new Builder();
  B.box(0.2, 0.045, 0.085, trimWood, -0.015, 0.145, 0, 0.006);
  B.box(0.06, 0.028, 0.072, wood, 0.055, 0.175, 0, 0.004);
  for (const fx of [-0.055, 0.015]) {
    B.cyl(0.02, 0.078, trimWood, fx, 0.195, 0, [0, 0, 0.16], 16, 0.018);
    B.cyl(0.0205, 0.018, darkPaint, fx - 0.006, 0.232, 0, [0, 0, 0.16], 16);
  }
  // Tiny forward wooden mast
  B.cyl(0.006, 0.13, wood, 0.15, 0.18, 0, [0, 0, 0.08], 10, 0.004);
  // Hand-carved tiny porthole dots along hull sides
  for (const sz of [-0.078, 0.078]) {
    for (let px = -0.16; px <= 0.11; px += 0.055) {
      B.cyl(0.007, 0.008, darkPaint, px, 0.09, sz, [Math.PI / 2, 0, 0], 10);
    }
  }
  // 2 iron axles underneath hull
  for (const ax of [-0.125, 0.115]) {
    B.cyl(0.008, 0.195, iron, ax, 0.036, 0, [Math.PI / 2, 0, 0], 12);
  }
  g.add(B.done(true));

  // 4 spinning bevelled wooden wheels on the axles (with carved spoke pegs so rotation reads unmistakably!)
  const wheels: THREE.Object3D[] = [];
  for (const ax of [-0.125, 0.115]) {
    for (const wz of [-0.098, 0.098]) {
      const wg = new THREE.Group();
      wg.position.set(ax, 0.036, wz);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.018, 22), trimWood);
      disc.rotation.x = Math.PI / 2;
      disc.castShadow = true;
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.024, 12), iron);
      hub.rotation.x = Math.PI / 2;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.009, 0.021), darkPaint);
      wg.add(disc, hub, stripe);
      g.add(wg);
      wheels.push(wg);
    }
  }

  g.scale.setScalar(scale);
  inkOutline(g, { width: 0.004, min: 0.8, max: 2.0 });
  return { group: g, wheels };
}

/** Crooked lucky brass coin with a crisp filed triangular V-notch cut out of its edge! */
export function buildNotchedCoin(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const R = 0.085; // hero readable scale (scaled down slightly in-hand, 1.8x in ECU)
  const sh = new THREE.Shape();
  const segs = 48;
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    // Slight crooked oval hand-struck shape
    const wobble = 1 + 0.045 * Math.cos(2 * a + 0.4) + 0.025 * Math.sin(3 * a);
    // Crisp triangular V-notch filed into edge around angle = 0.42 rad
    const dAng = Math.abs(Math.atan2(Math.sin(a - 0.42), Math.cos(a - 0.42)));
    const notch = dAng < 0.2 ? 1 - (1 - dAng / 0.2) * 0.28 : 1;
    const x = Math.cos(a) * R * wobble * notch;
    const y = Math.sin(a) * R * wobble * notch;
    if (i === 0) sh.moveTo(x, y);
    else sh.lineTo(x, y);
  }
  const edgeMat = tarnishedBrassMat("#CFA048");
  const faceMat = coinFaceMat();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.015, bevelEnabled: true, bevelThickness: 0.0035, bevelSize: 0.003, bevelSegments: 2 });
  geo.center();
  const coin = new THREE.Mesh(geo, [faceMat, edgeMat]);
  coin.castShadow = true;
  g.add(coin);

  // Embossed inner face medallions matching coin UVs
  const med = new THREE.Mesh(new THREE.CircleGeometry(R * 0.84, 36), faceMat);
  med.position.z = 0.0115;
  const medB = med.clone();
  medB.rotation.y = Math.PI;
  medB.position.z = -0.0115;
  g.add(med, medB);

  g.scale.setScalar(scale);
  return g;
}

/** Protagonist's 12-inch rusted iron wrench (for Character Sheet & Props Sheet fidelity). */
export function buildWrench(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const iron = new THREE.MeshStandardMaterial({ color: "#6F7884", roughness: 0.42, metalness: 0.78 });
  const B = new Builder();
  B.box(0.32, 0.032, 0.018, iron, 0, 0, 0, 0.006);
  // Open jaw crescent
  B.box(0.068, 0.022, 0.02, iron, 0.175, 0.024, 0, 0.005, [0, 0, -0.22]);
  B.box(0.068, 0.022, 0.02, iron, 0.175, -0.024, 0, 0.005, [0, 0, 0.22]);
  // Box end ring
  B.cyl(0.034, 0.02, iron, -0.175, 0, 0, [Math.PI / 2, 0, 0], 14);
  g.add(B.done(true));
  g.scale.setScalar(scale);
  return g;
}

/** Full 3D RMS Titanic 16-Compartment Architectural Blueprint Cutaway with 4 raked funnels & 29 glowing boilers! */
export function buildTitanicCutaway(scale = 1): { group: THREE.Group; fracture: THREE.Mesh; scanRing: THREE.Mesh; boilers: THREE.Group } {
  const g = new THREE.Group();
  const hullDark = new THREE.MeshStandardMaterial({ color: "#152B4A", roughness: 0.4, metalness: 0.5, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
  const cyanWire = new THREE.MeshBasicMaterial({ color: "#00E5FF", wireframe: true, transparent: true, opacity: 0.65, toneMapped: false });
  const cyanSolid = new THREE.MeshBasicMaterial({ color: "#00E5FF", transparent: true, opacity: 0.85, toneMapped: false });
  const deckLineMat = new THREE.MeshBasicMaterial({ color: "#68EFFF", transparent: true, opacity: 0.48, toneMapped: false });
  const boilerGlow = new THREE.MeshBasicMaterial({ color: "#FF9F3A", toneMapped: false });
  const dangerMat = new THREE.MeshBasicMaterial({ color: "#FF3535", transparent: true, opacity: 0.55, side: THREE.DoubleSide, toneMapped: false });
  const funnelMat = new THREE.MeshStandardMaterial({ color: "#274B7A", roughness: 0.45, metalness: 0.35, emissive: "#0A2A48", emissiveIntensity: 0.8 });
  const funnelCapMat = new THREE.MeshStandardMaterial({ color: "#122138", roughness: 0.6, metalness: 0.4 });

  // Ship side profile hull (length 9.0 m, bow right +x, stern left -x)
  const hullProfile = new THREE.Shape();
  hullProfile.moveTo(-4.35, 0.32); // counter stern
  hullProfile.lineTo(-4.05, 0.0);
  hullProfile.lineTo(3.55, 0.0);   // keel
  hullProfile.lineTo(4.45, 0.92);  // sharp bow rake
  hullProfile.lineTo(4.32, 1.15);  // forecastle sheer
  hullProfile.lineTo(2.95, 1.04);
  hullProfile.lineTo(-3.25, 0.98);
  hullProfile.lineTo(-4.48, 1.08); // poop deck sheer
  hullProfile.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullProfile, { depth: 1.1, bevelEnabled: false });
  hullGeo.translate(0, 0, -0.55);
  // Translucent back half + full cyan wireframe shell
  const hullBack = new THREE.Mesh(hullGeo, hullDark);
  hullBack.scale.set(1, 1, 0.48);
  hullBack.position.z = -0.28;
  g.add(hullBack);
  g.add(new THREE.Mesh(hullGeo, cyanWire));

  // Horizontal deck levels (G-deck through A-deck + Boat Deck)
  for (let d = 0; d < 6; d++) {
    const dy = 0.22 + d * 0.145;
    const len = d < 4 ? 7.6 : 5.4;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(len, 0.018, 1.04), deckLineMat);
    deck.position.set(d < 4 ? 0.0 : -0.1, dy, 0);
    g.add(deck);
  }

  // 16 Watertight Compartments (15 transverse watertight bulkhead planes glowing cyan; bow 1-5 tinted danger red!)
  for (let i = 0; i < 15; i++) {
    const bx = -3.7 + (i / 14) * 7.25;
    const isFlood = i >= 10; // forward 5 compartments breached by iceberg
    const planeMat = isFlood ? dangerMat : new THREE.MeshBasicMaterial({ color: "#00E5FF", transparent: true, opacity: 0.34, side: THREE.DoubleSide, toneMapped: false });
    const bh = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.86), planeMat);
    bh.rotation.y = Math.PI / 2;
    bh.position.set(bx, 0.44, 0);
    g.add(bh);
  }

  // 29 Coal-Fired Scotch Boilers glowing amber inside Boiler Rooms 1–6 (24 double-ended + 5 single-ended!)
  const boilers = new THREE.Group();
  const bGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.24, 10);
  bGeo.rotateZ(Math.PI / 2);
  let placed = 0;
  for (let row = 0; row < 6 && placed < 29; row++) {
    const count = row === 5 ? 4 : 5; // 5+5+5+5+5+4 = 29 boilers!
    const rx = -1.6 + row * 0.62;
    for (let j = 0; j < count; j++) {
      const rz = -0.32 + (j / Math.max(1, count - 1)) * 0.64;
      const bm = new THREE.Mesh(bGeo, boilerGlow);
      bm.position.set(rx, 0.14, rz);
      boilers.add(bm);
      placed++;
    }
  }
  g.add(boilers);

  // Superstructure + Boat Deck + Bridge wings
  const sup = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.32, 0.92), funnelMat);
  sup.position.set(-0.08, 1.15, 0);
  g.add(sup);
  const supWire = new THREE.Mesh(new THREE.BoxGeometry(4.92, 0.33, 0.94), cyanWire);
  supWire.position.copy(sup.position);
  g.add(supWire);
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 1.24), funnelMat);
  bridge.position.set(1.85, 1.28, 0);
  g.add(bridge);

  // 4 signature raked White-Star-style funnels (9.5 deg aft rake)
  for (let f = 0; f < 4; f++) {
    const fx = 1.28 - f * 0.88;
    const fg = new THREE.Group();
    fg.position.set(fx, 1.56, 0);
    fg.rotation.z = 0.165;
    fg.add(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.62, 18), funnelMat));
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.145, 0.14, 18), funnelCapMat);
    cap.position.y = 0.25;
    fg.add(cap);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.146, 0.01, 6, 20).rotateX(Math.PI / 2), cyanSolid);
    ring.position.y = 0.18;
    fg.add(ring);
    g.add(fg);
  }

  // Forward & Aft Masts
  for (const [mx, tilt] of [[2.85, 0.14], [-2.95, 0.15]]) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.032, 1.45, 8), cyanSolid);
    mast.position.set(mx, 1.68, 0);
    mast.rotation.z = tilt;
    g.add(mast);
  }

  // Crimson mid-ship stress fracture ring (pulses during B02 crisis beat!)
  const fracture = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.038, 10, 48),
    new THREE.MeshBasicMaterial({ color: "#FF3535", transparent: true, opacity: 0.88, toneMapped: false })
  );
  fracture.rotation.y = Math.PI / 2;
  fracture.position.set(-0.22, 0.68, 0);
  g.add(fracture);

  // Orbiting cyan telemetry scan ring
  const scanRing = new THREE.Mesh(
    new THREE.TorusGeometry(5.1, 0.022, 8, 96).rotateX(Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: "#00E5FF", transparent: true, opacity: 0.45, toneMapped: false })
  );
  scanRing.position.y = 0.04;
  g.add(scanRing);

  // Floating diegetic HUD telemetry cards spaced clear of masts!
  const cards: [string, string, [number, number, number], string][] = [
    ["COMP. STATUS", "16 WATERTIGHT", [-3.3, 2.75, 0.95], "#00E5FF"],
    ["BOILER OUTPUT", "29 ACTIVE · 215 PSI", [0.15, 2.85, -0.5], "#FFAD4A"],
    ["NORTH ATLANTIC", "WATER TEMP 28°F", [3.65, 2.65, 0.95], "#00E5FF"],
    ["BOW BREACH RISK", "RIVET 412 MPa", [2.65, -0.55, 1.35], "#FF4B4B"],
  ];
  for (const [t, v, pos, col] of cards) {
    const c = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 0.52), hudCardMat(t, v, col));
    c.position.set(...pos);
    g.add(c);
  }

  g.scale.setScalar(scale);
  return { group: g, fracture, scanRing, boilers };
}

/** Soft drifting cold breath vapor puffs near Tommy's mouth. */
export function buildColdBreathPuff(): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: "#DCEEFF", transparent: true, opacity: 0.34, depthWrite: false, toneMapped: false });
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.032 + i * 0.015, 10, 8), mat.clone());
    m.position.set(i * 0.045, i * 0.025, 0.04 + i * 0.055);
    g.add(m);
  }
  return g;
}

/** Sweeping electric cyan #00E5FF IQ neural wireframe cabin overlay (B14 & B16!). */
export function buildCabinWireframeOverlay(): THREE.Group {
  const g = new THREE.Group();
  const wireMat = new THREE.MeshBasicMaterial({ color: "#00E5FF", wireframe: true, transparent: true, opacity: 0.28, toneMapped: false });
  const shell = new THREE.Mesh(new THREE.BoxGeometry(3.75, 2.48, 4.35, 12, 8, 12), wireMat);
  shell.position.set(0, 1.24, 0);
  g.add(shell);

  const cards: [string, string, [number, number, number], string][] = [
    ["AIR PRESSURE", "101.8 kPa", [-0.14, 1.54, -0.82], "#00E5FF"],
    ["RIVET STRESS", "412 MPa · MAX", [0.85, 1.78, -0.65], "#FF5252"],
    ["HULL EXTERIOR", "28°F · ATLANTIC", [-0.32, 1.94, -1.35], "#00E5FF"],
  ];
  for (const [t, v, pos, col] of cards) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.215), hudCardMat(t, v, col));
    m.position.set(...pos);
    g.add(m);
  }
  return g;
}
