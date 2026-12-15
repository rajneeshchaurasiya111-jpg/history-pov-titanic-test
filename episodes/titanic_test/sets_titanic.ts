// titanic_test · 4 RICH 16:9 SETS (200 m apart): Museum, Boiler Room (29 boilers), G-Deck Cabin, 3D Titanic Cutaway.
// Zero plain boxes, zero literal room signboards — authentic 1912 riveted steel, peeling paint, wool, brass & PBR wear.
import * as THREE from "three";
import { Builder } from "../../kit/builder";
import { inkOutline } from "../../kit/ink";
import {
  boilerGaugeMat,
  bunkWoodMat,
  dampCabinDeckMat,
  darkRivetedIronMat,
  museumMarbleMat,
  rivetedCabinWallMat,
  tarnishedBrassMat,
  woolBlanketMat,
} from "./materials_titanic";
import {
  buildCabinWireframeOverlay,
  buildColdBreathPuff,
  buildMuseumVitrine,
  buildNotchedCoin,
  buildOilLantern,
  buildTitanicCutaway,
  buildToyBoat,
  buildWashbasinAndCalendar,
} from "./props_titanic";
import type { TitanicPlace } from "./lights_titanic";

export const PLACE_X: Record<TitanicPlace, number> = {
  museum: 0,
  boiler: 200,
  cabin: 400,
  cutaway: 600,
};

/** Helper to construct a stacked 1912 steerage upper/lower bunk bed frame flush against wall x = ±wallX. */
function buildBunkBed(side: -1 | 1, stripeColor: string): THREE.Group {
  const g = new THREE.Group();
  const wood = bunkWoodMat();
  const iron = darkRivetedIronMat(1, 1, "#3A424D");
  const mattressMat = new THREE.MeshStandardMaterial({ color: "#B8B0A0", roughness: 0.94, metalness: 0 });
  const blanketMat = woolBlanketMat(stripeColor);
  const pillowMat = new THREE.MeshStandardMaterial({ color: "#CFC8B8", roughness: 0.96, metalness: 0 });

  // Bunk dimensions: length 2.05 m along Z, width 0.86 m along X
  const W = 0.86, L = 2.05;
  const B = new Builder();
  // 4 iron vertical corner posts
  for (const px of [-W / 2 + 0.03, W / 2 - 0.03]) for (const pz of [-L / 2 + 0.04, L / 2 - 0.04]) {
    B.cyl(0.025, 2.02, iron, px, 1.01, pz, [0, 0, 0], 12);
  }
  // Lower (y=0.40) and upper (y=1.42) wooden frame rails
  for (const by of [0.4, 1.42]) {
    B.box(W, 0.09, 0.045, wood, 0, by, -L / 2 + 0.025, 0.006);
    B.box(W, 0.09, 0.045, wood, 0, by, L / 2 - 0.025, 0.006);
    B.box(0.045, 0.09, L, wood, -W / 2 + 0.025, by, 0, 0.006);
    B.box(0.045, 0.09, L, wood, W / 2 - 0.025, by, 0, 0.006);
    // Wooden guard rail on aisle side of upper bunk
    if (by > 1.0) {
      const gx = -side * (W / 2 - 0.025);
      B.box(0.035, 0.055, 1.35, wood, gx, by + 0.24, 0, 0.005);
      for (const rz of [-0.55, 0, 0.55]) B.box(0.03, 0.24, 0.03, iron, gx, by + 0.12, rz, 0.004);
    }
    // Mattresses
    B.box(W - 0.06, 0.13, L - 0.08, mattressMat, 0, by + 0.105, 0, 0.025);
    // Coarse wool blankets draped over lower two-thirds
    B.box(W - 0.03, 0.145, L * 0.64, blanketMat, 0, by + 0.12, L * 0.14, 0.022);
    // Wrinkled pillow near back bulkhead end
    B.box(0.56, 0.11, 0.34, pillowMat, 0, by + 0.205, -L / 2 + 0.28, 0.045, [0.06, side * 0.08, 0]);
  }
  // Small iron boarding ladder on front end
  const lx = -side * (W / 2 - 0.02);
  for (const lz of [-0.18, 0.18]) B.cyl(0.014, 1.48, iron, lx, 0.78, L / 2 - 0.3 + lz, [0, 0, 0], 10);
  for (let ry = 0.36; ry <= 1.32; ry += 0.24) B.cyl(0.012, 0.36, iron, lx, ry, L / 2 - 0.3, [Math.PI / 2, 0, 0], 10);

  g.add(B.done(true));
  return g;
}

export interface TitanicSets {
  museum: THREE.Group;
  vitrineWatch: THREE.Group;
  boiler: THREE.Group;
  boilerEmbers: THREE.Points;
  cabin: THREE.Group;
  cabinSway: THREE.Group;
  lanternPivot: THREE.Group;
  lanternFlame: THREE.Mesh;
  lanternPoint: THREE.PointLight;
  toyBoat: THREE.Group;
  toyWheels: THREE.Object3D[];
  breathPuff: THREE.Group;
  spinCoin: THREE.Group;
  iqPulseRing: THREE.Mesh;
  wireframeOverlay: THREE.Group;
  overheadMiniCutaway: THREE.Group;
  cabinCeiling: THREE.Mesh;
  cutaway: THREE.Group;
  heroCutaway: ReturnType<typeof buildTitanicCutaway>;
  icebergShard: THREE.Mesh;
}

export function buildAllTitanicSets(root: THREE.Group): TitanicSets {
  // =========================================================================
  // 1. MUSEUM HALL (x = 0)
  // =========================================================================
  const museum = new THREE.Group();
  museum.position.x = PLACE_X.museum;
  const mFloor = new THREE.Mesh(new THREE.PlaneGeometry(18, 18).rotateX(-Math.PI / 2), museumMarbleMat());
  mFloor.receiveShadow = true;
  museum.add(mFloor);

  const mWallMat = new THREE.MeshStandardMaterial({ color: "#1F293B", roughness: 0.72, metalness: 0.1 });
  const mRibMat = new THREE.MeshStandardMaterial({ color: "#2C3950", roughness: 0.55, metalness: 0.28 });
  const mB = new Builder();
  // Curved architectural wall bays behind vitrine
  mB.box(16, 5.5, 0.4, mWallMat, 0, 2.75, -5.2, 0.01);
  mB.box(0.4, 5.5, 14, mWallMat, -7.2, 2.75, 0, 0.01);
  mB.box(0.4, 5.5, 14, mWallMat, 7.2, 2.75, 0, 0.01);
  for (let wx = -6; wx <= 6; wx += 2.4) {
    mB.box(0.28, 5.5, 0.58, mRibMat, wx, 2.75, -5.0, 0.02);
  }
  // Distant ambient wall art/blueprint frames
  const frameBrass = tarnishedBrassMat("#7B6A44");
  const frameCanvas = new THREE.MeshStandardMaterial({ color: "#243A59", roughness: 0.65, metalness: 0.1 });
  for (const fx of [-3.6, 3.6]) {
    mB.box(2.0, 1.35, 0.08, frameBrass, fx, 2.45, -4.92, 0.015);
    mB.box(1.86, 1.2, 0.09, frameCanvas, fx, 2.45, -4.9, 0.008);
  }
  // Stanchion posts around pedestal
  const brass = tarnishedBrassMat("#B89146");
  for (const [sx, sz] of [[-1.05, 0.95], [1.05, 0.95], [-1.05, -0.95], [1.05, -0.95]]) {
    mB.cyl(0.08, 0.03, brass, sx, 0.015, sz, [0, 0, 0], 14);
    mB.cyl(0.018, 0.84, brass, sx, 0.44, sz, [0, 0, 0], 12);
    mB.ball(0.032, brass, sx, 0.88, sz);
  }
  museum.add(mB.done(true));

  // Velvet stanchion rope drapes (front + sides)
  const ropeMat = new THREE.MeshStandardMaterial({ color: "#5C222B", roughness: 0.92 });
  for (const [a, b] of [
    [[-1.05, 0.82, 0.95], [1.05, 0.82, 0.95]],
    [[-1.05, 0.82, -0.95], [-1.05, 0.82, 0.95]],
    [[1.05, 0.82, -0.95], [1.05, 0.82, 0.95]],
  ] as [[number, number, number], [number, number, number]][]) {
    const mid: [number, number, number] = [(a[0] + b[0]) / 2, 0.64, (a[2] + b[2]) / 2];
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(...a), new THREE.Vector3(...mid), new THREE.Vector3(...b)]);
    museum.add(new THREE.Mesh(new THREE.TubeGeometry(c, 20, 0.018, 8, false), ropeMat));
  }

  // Hero museum vitrine + rusted pocket watch
  const { group: vitrine, watch: vitrineWatch } = buildMuseumVitrine();
  museum.add(vitrine);

  // Overhead cold museum accent light + soft slate wall wash so marble & walls read cleanly!
  const mSpot = new THREE.PointLight("#A9D2FF", 9.0, 18, 1.3);
  mSpot.position.set(-2.2, 3.8, 2.5);
  museum.add(mSpot);
  const mFill = new THREE.PointLight("#7BA2E0", 7.0, 20, 1.2);
  mFill.position.set(2.8, 3.4, -2.0);
  museum.add(mFill);
  root.add(museum);

  // =========================================================================
  // 2. BOILER ROOM — 29 COAL-FIRED SCOTCH BOILERS (x = 200)
  // =========================================================================
  const boiler = new THREE.Group();
  boiler.position.x = PLACE_X.boiler;
  const ironPlate = darkRivetedIronMat(3, 3, "#343B45");
  const ironDark = darkRivetedIronMat(2, 2, "#262C34");
  const fireGlow = new THREE.MeshBasicMaterial({ color: "#FF7E1F", toneMapped: false });
  const fireCore = new THREE.MeshBasicMaterial({ color: "#FFD278", toneMapped: false });

  const bFloor = new THREE.Mesh(new THREE.PlaneGeometry(10, 26).rotateX(-Math.PI / 2), ironDark);
  bFloor.receiveShadow = true;
  boiler.add(bFloor);

  const bB = new Builder();
  // Ceiling & dark back bulkhead
  bB.box(10, 0.3, 26, ironDark, 0, 5.4, 0, 0.01);
  bB.box(10, 5.6, 0.4, ironDark, 0, 2.8, -12.5, 0.01);

  // Twin rows of riveted cylindrical Scotch boilers facing the central grate corridor!
  for (let row = 0; row < 5; row++) {
    const rz = 4.2 - row * 3.1;
    for (const side of [-1, 1]) {
      const bx = side * 3.35;
      // Boiler cylindrical drum (radius 1.48 m)
      bB.cyl(1.48, 2.2, ironPlate, bx, 1.95, rz, [0, 0, Math.PI / 2], 24);
      // 3 arched furnace firebox doors glowing fierce 2100K orange!
      for (const fz of [-0.72, 0, 0.72]) {
        const faceX = side * 2.22;
        bB.box(0.12, 0.56, 0.48, ironDark, faceX, 1.32, rz + fz, 0.02);
        bB.box(0.14, 0.38, 0.34, fireGlow, faceX - side * 0.02, 1.3, rz + fz, 0.01);
        bB.box(0.16, 0.16, 0.2, fireCore, faceX - side * 0.03, 1.24, rz + fz, 0.01);
      }
      // Curved overhead steam uptake pipe leading to central main
      bB.cyl(0.24, 2.1, ironPlate, side * 1.95, 4.15, rz, [0, 0, side * 0.55], 14);
      // Brass pressure gauge on front arch
      const gx = side * 2.18;
      const gDial = new THREE.Mesh(new THREE.CircleGeometry(0.18, 20), boilerGaugeMat());
      gDial.position.set(gx, 2.75, rz);
      gDial.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      boiler.add(gDial);
    }
    // Overhead giant steam main pipe span
    bB.cyl(0.36, 5.2, ironPlate, 0, 4.45, rz, [0, 0, Math.PI / 2], 16);
    bB.cyl(0.42, 0.12, brass, 0, 4.45, rz, [0, 0, Math.PI / 2], 16);
    // Warm orange furnace practical light every bay + soft slate-blue overhead fill so riveted drums shine!
    const fpt = new THREE.PointLight("#FF8E34", 13.0, 13.0, 1.45);
    fpt.position.set(0, 1.65, rz);
    boiler.add(fpt);
    if (row % 2 === 0) {
      const cfill = new THREE.PointLight("#7CA4DC", 6.5, 14.0, 1.3);
      cfill.position.set(0, 4.1, rz + 0.8);
      boiler.add(cfill);
    }
  }
  boiler.add(bB.done(true));

  // Rising glowing furnace embers
  const eCount = 90;
  const ePos = new Float32Array(eCount * 3);
  for (let i = 0; i < eCount; i++) {
    ePos[i * 3] = (((i * 73) % 100) / 100 - 0.5) * 4.2;
    ePos[i * 3 + 1] = ((i * 29) % 100) / 22;
    ePos[i * 3 + 2] = 5.5 - ((i * 41) % 100) / 6.5;
  }
  const eGeo = new THREE.BufferGeometry();
  eGeo.setAttribute("position", new THREE.BufferAttribute(ePos, 3));
  const boilerEmbers = new THREE.Points(
    eGeo,
    new THREE.PointsMaterial({ color: "#FFBD55", size: 0.08, transparent: true, opacity: 0.9, toneMapped: false })
  );
  boiler.add(boilerEmbers);
  root.add(boiler);

  // =========================================================================
  // 3. G-DECK 3RD-CLASS SWAYING CABIN (x = 400)
  // =========================================================================
  const cabin = new THREE.Group();
  cabin.position.x = PLACE_X.cabin;
  const cabinSway = new THREE.Group();
  cabin.add(cabinSway);

  const wallBackMat = rivetedCabinWallMat(2, 1);
  const wallSideMat = rivetedCabinWallMat(3, 1);
  const deckMat = dampCabinDeckMat();
  const pipeMat = darkRivetedIronMat(1, 3, "#4A525D");
  const redValve = new THREE.MeshStandardMaterial({ color: "#8C2C26", roughness: 0.55, metalness: 0.3 });

  // Cabin interior: width 3.8 m (x ∈ [-1.9, +1.9]), depth 4.4 m (z ∈ [-2.2, +2.2]), height 2.55 m
  const cFloor = new THREE.Mesh(new THREE.PlaneGeometry(3.85, 4.6).rotateX(-Math.PI / 2), deckMat);
  cFloor.receiveShadow = true;
  cabinSway.add(cFloor);

  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(3.85, 2.6), wallBackMat);
  backWall.position.set(0, 1.3, -2.2);
  backWall.receiveShadow = true;
  cabinSway.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.6), wallSideMat);
  leftWall.position.set(-1.9, 1.3, 0.1);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.receiveShadow = true;
  cabinSway.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.6), wallSideMat);
  rightWall.position.set(1.9, 1.3, 0.1);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.receiveShadow = true;
  cabinSway.add(rightWall);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(3.85, 4.6).rotateX(Math.PI / 2), darkRivetedIronMat(2, 2, "#39404A"));
  ceiling.position.set(0, 2.55, 0.1);
  cabinSway.add(ceiling);

  // Overhead riveted ceiling beams & steam pipes with red shutoff valve wheel!
  const cB = new Builder();
  for (const bz of [-1.8, -0.7, 0.4, 1.5]) {
    cB.box(3.84, 0.14, 0.12, pipeMat, 0, 2.48, bz, 0.01);
  }
  cB.cyl(0.055, 3.84, pipeMat, 0, 2.34, -1.62, [0, 0, Math.PI / 2], 14);
  cB.cyl(0.038, 3.84, pipeMat, 0, 2.24, -1.28, [0, 0, Math.PI / 2], 14);
  cB.cyl(0.045, 4.4, pipeMat, -1.78, 2.28, 0.0, [Math.PI / 2, 0, 0], 14);
  // Valve flanges
  for (const vx of [-0.95, 0.72]) cB.cyl(0.075, 0.05, brass, vx, 2.34, -1.62, [0, 0, Math.PI / 2], 12);
  // Wooden sea trunk tucked under edge
  cB.box(0.68, 0.36, 0.42, bunkWoodMat(), -0.62, 0.18, -1.86, 0.015);
  cB.box(0.70, 0.05, 0.44, ironDark, -0.62, 0.25, -1.86, 0.006);
  cabinSway.add(cB.done(true));

  // Red cast-iron steam shutoff valve wheel
  const valveWheel = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 10, 22), redValve);
  valveWheel.position.set(-0.95, 2.18, -1.52);
  cabinSway.add(valveWheel);

  // Small wooden crate footstool directly beneath Tommy's boots so his feet NEVER float over the aisle!
  const stool = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.42), bunkWoodMat());
  stool.position.set(0.92, 0.08, -0.28);
  stool.receiveShadow = true;
  stool.castShadow = true;
  cabinSway.add(stool);

  // Stacked bunks on BOTH sides: Left (Protagonist) & Right (Tommy) across ~1.25 m aisle!
  const leftBunk = buildBunkBed(-1, "#753130");
  leftBunk.position.set(-1.45, 0, -0.32);
  const rightBunk = buildBunkBed(1, "#304B70");
  rightBunk.position.set(1.45, 0, -0.32);
  cabinSway.add(leftBunk, rightBunk);

  // Bolted round brass porthole on back wall left showing icy 7500K North Atlantic night sky + stars!
  const portG = new THREE.Group();
  portG.position.set(-0.56, 1.56, -2.18);
  const pRim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.048, 12, 32), tarnishedBrassMat("#AD843D"));
  const pGlass = new THREE.Mesh(
    new THREE.CircleGeometry(0.285, 32),
    new THREE.MeshBasicMaterial({ color: "#152C52", toneMapped: false })
  );
  pGlass.position.z = -0.01;
  // Tiny distant stars + subtle icy moon glow in porthole (7500K North Atlantic night)
  const moonDisk = new THREE.Mesh(
    new THREE.CircleGeometry(0.052, 20),
    new THREE.MeshBasicMaterial({ color: "#E4F4FF", toneMapped: false })
  );
  moonDisk.position.set(0.09, 0.09, -0.005);
  portG.add(pGlass, moonDisk, pRim);
  for (const [sx, sy, sr] of [[-0.14, 0.12, 0.011], [-0.08, 0.02, 0.008], [0.02, 0.16, 0.009], [-0.12, -0.06, 0.007], [0.16, -0.04, 0.008]]) {
    const st = new THREE.Mesh(new THREE.CircleGeometry(sr, 8), new THREE.MeshBasicMaterial({ color: "#CFE8FF", toneMapped: false }));
    st.position.set(sx, sy, -0.004);
    portG.add(st);
  }
  const horizonLine = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.085), new THREE.MeshBasicMaterial({ color: "#0B1932", toneMapped: false }));
  horizonLine.position.set(0, -0.18, -0.006);
  portG.add(horizonLine);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.03, 8).rotateX(Math.PI / 2), brass);
    bolt.position.set(Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.042);
    portG.add(bolt);
  }
  cabinSway.add(portG);

  // Cold 7500K Atlantic moonlight rim spill from porthole
  const portLight = new THREE.PointLight("#70AEFF", 4.4, 5.2, 1.8);
  portLight.position.set(-0.56, 1.56, -1.78);
  cabinSway.add(portLight);

  // Porcelain washbasin + brass faucet + bolted "APRIL 14, 1912" calendar plate right on back wall!
  const washAndCal = buildWashbasinAndCalendar();
  washAndCal.position.set(0.32, 0, -2.19);
  cabinSway.add(washAndCal);

  // Hanging swaying gimbal brass oil lantern (warm 2400K key light!)
  const { group: lanternPivot, flame: lanternFlame, point: lanternPoint } = buildOilLantern();
  lanternPivot.position.set(0.05, 2.52, -0.35);
  cabinSway.add(lanternPivot);

  // Soft warm bounce light beside Tommy's bunk so wooden toy boat & flat-cap read crisply in B08–B11!
  const toyBounce = new THREE.PointLight("#FFE0B5", 2.4, 3.2, 1.8);
  toyBounce.position.set(0.62, 1.15, 0.55);
  cabinSway.add(toyBounce);

  // Tommy's hand-carved wooden toy boat resting snugly on his lower bunk mattress (top y=0.575)!
  const { group: toyBoat, wheels: toyWheels } = buildToyBoat(0.92);
  toyBoat.position.set(1.09, 0.578, 0.06);
  toyBoat.rotation.set(0.0, -0.62, 0);
  cabinSway.add(toyBoat);

  // Cold breath vapor puffs drifting beside Tommy
  const breathPuff = buildColdBreathPuff();
  breathPuff.position.set(1.06, 1.24, -0.18);
  breathPuff.rotation.y = -Math.PI * 0.45;
  cabinSway.add(breathPuff);

  // Crooked notched brass coin hovering/spinning during B12–B13 ECU!
  const spinCoin = buildNotchedCoin(1.45);
  spinCoin.visible = false;
  spinCoin.position.set(-0.78, 1.38, 0.34);
  cabinSway.add(spinCoin);

  // Electric #00E5FF cyan IQ pulse ring expanding behind spinning coin in B13!
  const iqPulseRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.18, 0.012, 10, 48),
    new THREE.MeshBasicMaterial({ color: "#00E5FF", transparent: true, opacity: 0, toneMapped: false })
  );
  iqPulseRing.visible = false;
  iqPulseRing.position.set(-0.78, 1.38, 0.3);
  cabinSway.add(iqPulseRing);

  // Sweeping #00E5FF holographic wireframe cabin overlay (B14 & B16!)
  const wireframeOverlay = buildCabinWireframeOverlay();
  wireframeOverlay.visible = false;
  cabinSway.add(wireframeOverlay);

  // Translucent cyan Titanic decks rising above the cabin in B16 Finale Pull-Back!
  const { group: overheadMiniCutaway } = buildTitanicCutaway(0.46);
  overheadMiniCutaway.position.set(0, 2.75, -0.45);
  overheadMiniCutaway.visible = false;
  cabin.add(overheadMiniCutaway);

  inkOutline(cabinSway, { width: 0.005, min: 0.8, max: 2.0 });
  root.add(cabin);

  // =========================================================================
  // 4. 3D TITANIC 16-COMPARTMENT BLUEPRINT CUTAWAY VOID (x = 600)
  // =========================================================================
  const cutaway = new THREE.Group();
  cutaway.position.x = PLACE_X.cutaway;

  // Blueprint radial floor grid (deep slate navy + faint cyan grid lines)
  const grid = new THREE.GridHelper(32, 32, "#00A8CC", "#1B3B63");
  grid.position.y = -1.15;
  cutaway.add(grid);

  const heroCutaway = buildTitanicCutaway(1.08);
  heroCutaway.group.position.set(0, 0.15, 0);
  cutaway.add(heroCutaway.group);

  // Stylized translucent iceberg crystal shard near bow for B02 collision threat!
  const iceGeo = new THREE.ConeGeometry(1.15, 2.5, 6);
  iceGeo.scale(1.2, 1.0, 0.72);
  const icebergShard = new THREE.Mesh(
    iceGeo,
    new THREE.MeshStandardMaterial({ color: "#9CD8FF", emissive: "#1E4B78", emissiveIntensity: 0.35, transparent: true, opacity: 0.78, roughness: 0.25, metalness: 0.15 })
  );
  icebergShard.position.set(4.55, 0.05, 1.45);
  icebergShard.rotation.set(0.15, 0.4, 0.22);
  cutaway.add(icebergShard);

  // Subtle rim light inside blueprint void
  const cPt = new THREE.PointLight("#4EDDFF", 4.5, 22, 1.4);
  cPt.position.set(0, 3.2, 5.5);
  cutaway.add(cPt);
  root.add(cutaway);

  return {
    museum,
    vitrineWatch,
    boiler,
    boilerEmbers,
    cabin,
    cabinSway,
    lanternPivot,
    lanternFlame,
    lanternPoint,
    toyBoat,
    toyWheels,
    breathPuff,
    spinCoin,
    iqPulseRing,
    wireframeOverlay,
    overheadMiniCutaway,
    cabinCeiling: ceiling,
    cutaway,
    heroCutaway,
    icebergShard,
  };
}
