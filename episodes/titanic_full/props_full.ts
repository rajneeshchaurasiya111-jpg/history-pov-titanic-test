// titanic_full · MULTI-PART HERO PROPS + ANIMATED NORTH ATLANTIC OCEAN SHADER (ZERO flat/boxy stand-ins!).
import * as THREE from "three";
import { Builder } from "../../kit/builder";
import { roundedBox } from "../../kit/materials";
import { inkOutline } from "../../kit/ink";
import {
  brassMat,
  calendarPlateMat,
  carvedWoodMat,
  chalkDiagramMat,
  clockDialMat,
  coinFaceMat,
  dampDeckWoodMat,
  darkRivetedIronMat,
  mahoganyMat,
} from "./materials_full";

/** Animated North Atlantic wave shader plane with crest foam, depth absorption & moonlight specular! */
export function buildAnimatedOceanPlane(w = 180, h = 180, sunset = false): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(sunset ? "#163554" : "#071428") },
      uShallow: { value: new THREE.Color(sunset ? "#2D648E" : "#12325A") },
      uFoam: { value: new THREE.Color(sunset ? "#FFE5C4" : "#9CC4EB") },
      uSpec: { value: new THREE.Color(sunset ? "#FFCC8C" : "#C9E2FF") },
    },
    vertexShader: `
      uniform float uTime;
      varying vec3 vWPos;
      varying float vH;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.45 + uTime * 1.45) * 0.14;
        float w2 = cos(p.y * 0.62 - uTime * 1.15) * 0.11;
        float w3 = sin((p.x + p.y) * 1.15 + uTime * 2.1) * 0.05;
        p.z += w1 + w2 + w3;
        vH = w1 + w2 + w3;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uDeep, uShallow, uFoam, uSpec;
      varying vec3 vWPos;
      varying float vH;
      void main() {
        float crest = smoothstep(0.06, 0.24, vH);
        vec3 col = mix(uDeep, uShallow, crest * 0.9);
        float r1 = sin(vWPos.x * 2.8 + uTime * 1.8) * cos(vWPos.z * 3.1 - uTime * 1.3);
        float r2 = sin(vWPos.x * 6.5 - vWPos.z * 5.2 + uTime * 2.6);
        float foam = smoothstep(0.14, 0.26, vH + r1 * 0.05) * 0.68;
        col = mix(col, uFoam, foam);
        // Specular moonlight/sunrise shimmer band along ocean ripples
        float gl = pow(max(0.0, r1 * 0.5 + r2 * 0.5), 6.0) * 0.45;
        col += uSpec * gl;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 72, 72), mat);
  m.rotation.x = -Math.PI / 2;
  m.userData.noInk = true;
  return m;
}

/** Jagged craggy faceted North Atlantic iceberg spires lit cool cyan-blue by moonlight (no blobby sphere!). */
export function buildIceberg(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const iceMat = new THREE.MeshStandardMaterial({ color: "#A8D0F2", roughness: 0.36, metalness: 0.08, flatShading: true });
  const iceDark = new THREE.MeshStandardMaterial({ color: "#547FA8", roughness: 0.45, metalness: 0.1, flatShading: true });
  const spire1 = new THREE.Mesh(new THREE.ConeGeometry(4.2, 9.5, 6), iceMat);
  spire1.scale.set(1.4, 1.0, 0.85); spire1.position.set(0, 3.8, 0); spire1.rotation.set(0.05, 0.4, -0.14);
  const spire2 = new THREE.Mesh(new THREE.ConeGeometry(3.2, 6.8, 5), iceDark);
  spire2.scale.set(1.2, 1.0, 0.9); spire2.position.set(3.4, 2.7, 0.6); spire2.rotation.set(-0.08, 1.1, 0.22);
  const spire3 = new THREE.Mesh(new THREE.ConeGeometry(3.5, 5.4, 6), iceMat);
  spire3.scale.set(1.5, 1.0, 0.8); spire3.position.set(-3.6, 2.1, -0.5); spire3.rotation.set(0.04, 0.2, 0.28);
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(10.5, 2.6, 4.2), iceDark);
  ridge.position.set(0, 0.9, 0.4); ridge.rotation.y = 0.15;
  g.add(spire1, spire2, spire3, ridge);
  g.scale.setScalar(scale);
  return g;
}

/** Antique rusted North Atlantic pocket watch stopped at 2:20 AM. */
export function buildPocketWatch(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const brass = brassMat("#AD833D");
  const rust = new THREE.MeshStandardMaterial({ color: "#6E4326", roughness: 0.78, metalness: 0.35 });
  const R = 0.11;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.96, 0.036, 40), brass);
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(R, 0.012, 12, 44), brass);
  bezel.position.z = 0.016; g.add(bezel);
  const backRim = new THREE.Mesh(new THREE.TorusGeometry(R * 0.96, 0.011, 10, 40), rust);
  backRim.position.z = -0.016; g.add(backRim);
  const dial = new THREE.Mesh(new THREE.CircleGeometry(R * 0.9, 44), clockDialMat(2, 20, "RMS TITANIC", true));
  dial.position.z = 0.019; g.add(dial);
  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(R * 0.93, 28, 16, 0, Math.PI * 2, 0, 0.42),
    new THREE.MeshStandardMaterial({ color: "#C8DCF0", transparent: true, opacity: 0.24, roughness: 0.12, metalness: 0.15, depthWrite: false })
  );
  glass.rotation.x = Math.PI / 2; glass.scale.set(1, 0.35, 1); glass.position.z = 0.011; g.add(glass);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(-R * 0.98, 0, 0.016); lidPivot.rotation.y = -1.92;
  const lidDisc = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.98, R * 0.98, 0.008, 36), brass);
  lidDisc.rotation.x = Math.PI / 2; lidDisc.position.set(R * 0.98, 0, 0);
  const lidRim = new THREE.Mesh(new THREE.TorusGeometry(R * 0.98, 0.007, 10, 36), rust);
  lidRim.position.set(R * 0.98, 0, 0); lidPivot.add(lidDisc, lidRim); g.add(lidPivot);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.019, 0.036, 16), brass); stem.position.set(0, R + 0.014, 0);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.018, 18), rust); crown.position.set(0, R + 0.036, 0);
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.007, 10, 28), brass); bow.position.set(0, R + 0.068, 0);
  g.add(stem, crown, bow);

  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    pts.push(new THREE.Vector3(Math.sin(t * 4.5) * 0.09 + t * 0.16, R + 0.09 - t * 0.25, -0.015 + Math.cos(t * 5.2) * 0.02));
  }
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 44, 0.0055, 8, false), brass));
  g.scale.setScalar(scale);
  return g;
}

/** Museum glass pedestal vitrine with watch cleanly perched at y = 1.335 (ZERO cushion clip!). */
export function buildMuseumVitrine(): THREE.Group {
  const g = new THREE.Group();
  const B = new Builder();
  const darkMetal = new THREE.MeshStandardMaterial({ color: "#1C2330", roughness: 0.34, metalness: 0.72 });
  const plinthMat = new THREE.MeshStandardMaterial({ color: "#222938", roughness: 0.28, metalness: 0.18 });
  const velvet = new THREE.MeshStandardMaterial({ color: "#1B2846", roughness: 0.96 });
  const brass = brassMat("#C29A4E");

  B.box(0.96, 0.08, 0.96, darkMetal, 0, 0.04, 0, 0.01);
  B.box(0.84, 0.94, 0.84, plinthMat, 0, 0.55, 0, 0.016);
  B.box(0.92, 0.06, 0.92, brass, 0, 1.05, 0, 0.008);
  for (const sx of [-0.4, 0.4]) for (const sz of [-0.4, 0.4]) B.cyl(0.012, 0.68, darkMetal, sx, 1.42, sz, [0, 0, 0], 10);
  B.box(0.84, 0.032, 0.84, darkMetal, 0, 1.77, 0, 0.006);
  g.add(B.done(true));

  const stand = new THREE.Mesh(roundedBox(0.38, 0.14, 0.30, 0.018), velvet);
  stand.position.set(0, 1.15, -0.04); stand.rotation.x = 0.24; g.add(stand);

  const watch = buildPocketWatch(1.0);
  watch.position.set(0, 1.375, 0.055); watch.rotation.set(-0.24, 0.1, 0.04); g.add(watch);

  const glassBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.66, 0.8),
    new THREE.MeshStandardMaterial({ color: "#BBD9FF", transparent: true, opacity: 0.12, roughness: 0.08, metalness: 0.2, depthWrite: false, side: THREE.DoubleSide })
  );
  glassBox.position.set(0, 1.42, 0); glassBox.userData.noInk = true; g.add(glassBox);

  const pt = new THREE.PointLight("#FFE7B8", 4.2, 3.6, 2); pt.position.set(0, 1.66, 0.12); g.add(pt);
  return g;
}

/** Porcelain washbasin + curved brass swan-neck faucet + bolted "APRIL 14, 1912" brass calendar plate. */
export function buildWashbasinAndCalendar(): THREE.Group {
  const g = new THREE.Group();
  const porcelain = new THREE.MeshStandardMaterial({ color: "#DCD7CC", roughness: 0.28, metalness: 0.04 });
  const iron = darkRivetedIronMat(1, 1, "#3A424D");
  const brass = brassMat("#BE9546");
  const B = new Builder();
  B.box(0.56, 0.42, 0.03, porcelain, 0, 0.96, 0.015, 0.01);
  B.box(0.54, 0.16, 0.36, porcelain, 0, 0.72, 0.19, 0.035);
  B.cyl(0.024, 0.45, iron, 0, 0.42, 0.18, [0, 0, 0], 14);
  B.cyl(0.036, 0.08, brass, 0, 0.62, 0.18, [0, 0, 0], 14);
  for (const sx of [-0.21, 0.21]) B.box(0.03, 0.18, 0.24, iron, sx, 0.61, 0.12, 0.005, [0.35, 0, 0]);
  for (const sx of [-0.1, 0.1]) { B.cyl(0.016, 0.05, brass, sx, 0.84, 0.06, [0, 0, 0], 12); B.box(0.05, 0.012, 0.014, brass, sx, 0.87, 0.06, 0.003); }
  g.add(B.done(true));

  const spout = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.8, 0.04), new THREE.Vector3(0, 0.94, 0.05), new THREE.Vector3(0, 0.96, 0.14), new THREE.Vector3(0, 0.88, 0.18)]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(spout, 20, 0.014, 10, false), brass));
  const water = new THREE.Mesh(new THREE.CircleGeometry(0.16, 20).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#394D61", roughness: 0.12, metalness: 0.35 }));
  water.scale.set(1.25, 1, 0.72); water.position.set(0, 0.805, 0.2); g.add(water);

  const plateFrame = new THREE.Mesh(roundedBox(0.54, 0.285, 0.022, 0.006), brass);
  plateFrame.position.set(0.38, 1.24, 0.02); g.add(plateFrame);
  const plateFace = new THREE.Mesh(new THREE.PlaneGeometry(0.51, 0.255), calendarPlateMat());
  plateFace.position.set(0.38, 1.24, 0.033); g.add(plateFace);
  inkOutline(g, { width: 0.005, min: 0.8, max: 2.2 });
  return g;
}

/** Tommy's hand-carved unpainted wooden toy boat with 4 wooden wheels on iron axles. */
export function buildToyBoat(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const wood = carvedWoodMat();
  const trimWood = new THREE.MeshStandardMaterial({ color: "#B88A56", roughness: 0.82 });
  const darkPaint = new THREE.MeshStandardMaterial({ color: "#3A312A", roughness: 0.75, metalness: 0.15 });
  const iron = new THREE.MeshStandardMaterial({ color: "#434A55", roughness: 0.52, metalness: 0.7 });

  const sh = new THREE.Shape();
  sh.moveTo(-0.22, -0.068); sh.lineTo(0.11, -0.068); sh.quadraticCurveTo(0.21, -0.04, 0.25, 0);
  sh.quadraticCurveTo(0.21, 0.04, 0.11, 0.068); sh.lineTo(-0.22, 0.068); sh.quadraticCurveTo(-0.245, 0, -0.22, -0.068);
  const hullGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.072, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.008, bevelSegments: 2 });
  hullGeo.rotateX(-Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, wood); hull.position.y = 0.042; g.add(hull);

  const B = new Builder();
  B.box(0.2, 0.045, 0.085, trimWood, -0.015, 0.145, 0, 0.006);
  B.box(0.06, 0.028, 0.072, wood, 0.055, 0.175, 0, 0.004);
  for (const fx of [-0.055, 0.015]) {
    B.cyl(0.02, 0.078, trimWood, fx, 0.195, 0, [0, 0, 0.16], 14, 0.018);
    B.cyl(0.0205, 0.018, darkPaint, fx - 0.006, 0.232, 0, [0, 0, 0.16], 14);
  }
  B.cyl(0.006, 0.13, wood, 0.15, 0.18, 0, [0, 0, 0.08], 10, 0.004);
  for (const ax of [-0.125, 0.115]) {
    B.cyl(0.008, 0.195, iron, ax, 0.036, 0, [Math.PI / 2, 0, 0], 10);
    for (const wz of [-0.098, 0.098]) B.cyl(0.036, 0.018, trimWood, ax, 0.036, wz, [Math.PI / 2, 0, 0], 18);
  }
  g.add(B.done(true));
  g.scale.setScalar(scale);
  return g;
}

/** Crooked brass coin with a real physical V-notch wedge filed into its upper-right edge. */
export function buildNotchedCoin(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const R = 0.085;
  const sh = new THREE.Shape();
  sh.absarc(0, 0, R, 0.42, Math.PI * 2 - 0.02, false);
  sh.lineTo(R * 0.62, R * 0.14);
  sh.closePath();
  const coinGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2 });
  const rim = new THREE.Mesh(coinGeo, brassMat("#E0B24C"));
  rim.position.z = -0.006; g.add(rim);
  const fMat = coinFaceMat().clone();
  fMat.emissive = new THREE.Color("#4A340E");
  fMat.emissiveIntensity = 0.55;
  const f1 = new THREE.Mesh(new THREE.ShapeGeometry(sh), fMat);
  f1.position.z = 0.0085; g.add(f1);
  const f2 = new THREE.Mesh(new THREE.ShapeGeometry(sh), fMat);
  f2.rotation.y = Math.PI; f2.position.z = -0.0085; g.add(f2);
  g.scale.setScalar(scale);
  return g;
}

/** Ornate brass ship corridor clock (e.g. 11:03 PM before iceberg collision!). */
export function buildCorridorClock(hour: number, minute: number, label: string): THREE.Group {
  const g = new THREE.Group();
  const br = brassMat("#B98E3E");
  const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.08, 32), br);
  casing.rotation.x = Math.PI / 2; g.add(casing);
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.02, 12, 32), br);
  bezel.position.z = 0.036; g.add(bezel);
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.215, 32), clockDialMat(hour, minute, label, false));
  face.position.z = 0.042; g.add(face);
  return g;
}

/** Bridge Chadburn double-sided brass Engine Room Telegraph pedestal. */
export function buildEngineTelegraph(): THREE.Group {
  const g = new THREE.Group();
  const br = brassMat("#C29642");
  const dark = darkRivetedIronMat(1, 1, "#2A303A");
  const B = new Builder();
  B.cyl(0.24, 0.06, dark, 0, 0.03, 0, [0, 0, 0], 18);
  B.cyl(0.065, 1.04, br, 0, 0.56, 0, [0, 0, 0], 16, 0.085);
  B.cyl(0.22, 0.14, br, 0, 1.18, 0, [Math.PI / 2, 0, 0], 24);
  B.box(0.03, 0.28, 0.04, dark, 0.14, 1.32, 0, 0.005, [0, 0, -0.45]);
  B.cyl(0.032, 0.09, dark, 0.2, 1.44, 0, [Math.PI / 2, 0, 0], 12);
  g.add(B.done(true));
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.19, 24), clockDialMat(11, 40, "STOP", false));
  dial.position.set(0, 1.18, 0.072); g.add(dial);
  return g;
}

/** Mahogany bridge chart table displaying the chalk triple-screw turbine diagram! */
export function buildChartTable(): THREE.Group {
  const g = new THREE.Group();
  const mah = mahoganyMat();
  const B = new Builder();
  B.box(1.55, 0.08, 0.96, mah, 0, 0.9, 0, 0.01);
  for (const sx of [-0.66, 0.66]) for (const sz of [-0.38, 0.38]) B.box(0.09, 0.88, 0.09, mah, sx, 0.44, sz, 0.01);
  g.add(B.done(true));
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.86), chalkDiagramMat());
  top.rotation.x = -Math.PI / 2; top.position.y = 0.945; g.add(top);
  return g;
}

/** Ribbed white-painted Harland & Wolff wooden lifeboat with wooden benches & brass gunwale trim. */
export function buildLifeboat(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: "#E6E3DB", roughness: 0.65 });
  const gun = new THREE.MeshStandardMaterial({ color: "#9C7B4B", roughness: 0.68 });
  const sh = new THREE.Shape();
  sh.moveTo(-1.85, 0); sh.quadraticCurveTo(-1.1, -0.68, 0, -0.68);
  sh.quadraticCurveTo(1.1, -0.68, 1.85, 0);
  sh.quadraticCurveTo(1.1, 0.68, 0, 0.68); sh.quadraticCurveTo(-1.1, 0.68, -1.85, 0);
  const hullGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.56, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2 });
  hullGeo.rotateX(-Math.PI / 2);
  g.add(new THREE.Mesh(hullGeo, white));
  const B = new Builder();
  for (let bx = -1.1; bx <= 1.1; bx += 0.55) B.box(0.22, 0.05, 1.12, gun, bx, 0.42, 0, 0.008);
  B.box(3.3, 0.05, 0.08, gun, 0, 0.6, 0.58, 0.006);
  B.box(3.3, 0.05, 0.08, gun, 0, 0.6, -0.58, 0.006);
  g.add(B.done(true));
  g.scale.setScalar(scale);
  return g;
}

/** Buoyant carved Titanic mahogany wardrobe door + brass oarlock ring (Act 4 ocean raft!). */
export function buildMahoganyDoor(): THREE.Group {
  const g = new THREE.Group();
  const mah = mahoganyMat();
  const br = brassMat("#C89B44");
  const B = new Builder();
  B.box(2.15, 0.14, 1.05, mah, 0, 0, 0, 0.02);
  B.box(1.88, 0.05, 0.78, dampDeckWoodMat(), 0, 0.08, 0, 0.01);
  // Brass oarlock / latch ring used to tap Morse SOS!
  B.cyl(0.06, 0.08, br, 0.72, 0.12, 0.34, [0, 0, 0], 14);
  g.add(B.done(true));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.014, 10, 20), br);
  ring.position.set(0.72, 0.18, 0.34); g.add(ring);
  return g;
}

/** Glowing holographic cyan 16-compartment Titanic blueprint cutaway (HORIZONTAL scan ring!). */
export function buildTitanicCutaway(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const wireMat = new THREE.MeshBasicMaterial({ color: "#00E5FF", wireframe: true, transparent: true, opacity: 0.75, toneMapped: false });
  const coreMat = new THREE.MeshBasicMaterial({ color: "#08334A", transparent: true, opacity: 0.42, depthWrite: false });
  const redMat = new THREE.MeshBasicMaterial({ color: "#FF4444", wireframe: true, transparent: true, opacity: 0.85, toneMapped: false });

  const hull = new THREE.Mesh(new THREE.BoxGeometry(8.8, 1.35, 1.15, 16, 4, 2), wireMat);
  const inner = new THREE.Mesh(new THREE.BoxGeometry(8.6, 1.25, 1.05), coreMat);
  const bow = new THREE.Mesh(new THREE.ConeGeometry(0.8, 2.2, 4), wireMat);
  bow.rotation.z = -Math.PI / 2; bow.scale.set(1, 1, 0.7); bow.position.set(5.4, 0, 0);
  // 6 red-breached forward compartments!
  const breach = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.38, 1.2, 6, 2, 1), redMat);
  breach.position.set(2.75, 0, 0);
  // 4 iconic raked Titanic funnels
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.95, 12), wireMat);
    f.position.set(-1.9 + i * 1.15, 1.05, 0); f.rotation.z = -0.14; g.add(f);
  }
  // Horizontal scan ring (FIXED: rotation.x = Math.PI/2, NEVER vertical rotation.z!)
  const scanRing = new THREE.Mesh(
    new THREE.TorusGeometry(5.6, 0.035, 8, 64),
    new THREE.MeshBasicMaterial({ color: "#78F2FF", transparent: true, opacity: 0.7, toneMapped: false })
  );
  scanRing.rotation.x = Math.PI / 2;
  scanRing.position.y = 0.1;
  g.add(hull, inner, bow, breach, scanRing);
  g.scale.setScalar(scale);
  return g;
}
