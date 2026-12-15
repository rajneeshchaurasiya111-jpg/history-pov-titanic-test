// titanic_full · ALL 12 RICH 16:9 SETS (100m apart, animated ocean/clouds, iceberg, 3-map PBR walls, >= 25 cm bunk clearance!).
import * as THREE from "three";
import { Builder } from "../../kit/builder";
import {
  boilerGaugeMat,
  brassMat,
  buildCloudSkyDome,
  dampDeckWoodMat,
  darkRivetedIronMat,
  mahoganyMat,
  museumFlutedWallMat,
  museumMarbleMat,
  rivetedCabinWallMat,
  woolBlanketMat,
} from "./materials_full";
import {
  buildAnimatedOceanPlane,
  buildChartTable,
  buildCorridorClock,
  buildEngineTelegraph,
  buildIceberg,
  buildLifeboat,
  buildMahoganyDoor,
  buildMuseumVitrine,
  buildNotchedCoin,
  buildTitanicCutaway,
  buildToyBoat,
  buildWashbasinAndCalendar,
} from "./props_full";

export type FullPlace =
  | "museum" | "boiler" | "cabin" | "corridor" | "boat_deck" | "bridge"
  | "brig" | "lounge" | "collapsible" | "stern" | "ocean" | "carpathia";

export const PLACE_X: Record<FullPlace, number> = {
  museum: 0, boiler: 100, cabin: 200, corridor: 300, boat_deck: 400, bridge: 500,
  brig: 600, lounge: 700, collapsible: 800, stern: 900, ocean: 1000, carpathia: 1100,
};

function buildBunkSafe(side: -1 | 1, stripe: string): THREE.Group {
  // v4 FIX: UPPER BUNK underside raised to y = 1.78 m (giving >= 26 cm clear headroom above Protagonist & Tommy!)
  const g = new THREE.Group();
  const wood = dampDeckWoodMat();
  const iron = darkRivetedIronMat(1, 1, "#3A424D");
  const W = 0.86, L = 2.05;
  const B = new Builder();
  for (const px of [-W / 2 + 0.03, W / 2 - 0.03]) for (const pz of [-L / 2 + 0.04, L / 2 - 0.04]) B.cyl(0.025, 2.55, iron, px, 1.275, pz, [0, 0, 0], 10);
  for (const by of [0.38, 1.82]) {
    B.box(W, 0.08, L, wood, 0, by, 0, 0.01);
    B.box(W - 0.06, 0.12, L - 0.08, new THREE.MeshStandardMaterial({ color: "#BEB6A6", roughness: 0.94 }), 0, by + 0.095, 0, 0.022);
    B.box(W - 0.03, 0.135, L * 0.62, woolBlanketMat(stripe), 0, by + 0.11, L * 0.15, 0.02);
    B.box(0.56, 0.1, 0.32, new THREE.MeshStandardMaterial({ color: "#D4CEC0", roughness: 0.96 }), 0, by + 0.19, -L / 2 + 0.28, 0.04);
    if (by > 1.0) B.box(0.035, 0.05, 1.35, wood, -side * (W / 2 - 0.025), by + 0.24, 0, 0.005);
  }
  g.add(B.done(true)); return g;
}

export interface FullSets {
  groups: Record<FullPlace, THREE.Group>;
  animatedOceans: THREE.Mesh[];
  animatedSkies: THREE.Mesh[];
  cabinWire: THREE.Group;
  cutawayObj: THREE.Group;
  spinCoin: THREE.Group;
}

export function buildAllFullSets(root: THREE.Group): FullSets {
  const animatedOceans: THREE.Mesh[] = [];
  const animatedSkies: THREE.Mesh[] = [];
  let coinRef = new THREE.Group();
  const groups = {} as Record<FullPlace, THREE.Group>;
  const mk = (p: FullPlace) => { const g = new THREE.Group(); g.position.x = PLACE_X[p]; root.add(g); groups[p] = g; return g; };

  // 1. MUSEUM (Fluted 3-map marble wall behind watch + stanchions + velvet ropes + warm plinth spot!)
  {
    const g = mk("museum");
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(16, 16).rotateX(-Math.PI / 2), museumMarbleMat()));
    const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 5.4), museumFlutedWallMat(4, 1));
    back.position.set(0, 2.7, -3.4); g.add(back);
    const B = new Builder();
    const br = brassMat("#B89146");
    for (const [sx, sz] of [[-1.05, 0.95], [1.05, 0.95], [-1.05, -0.95], [1.05, -0.95]]) {
      B.cyl(0.08, 0.03, br, sx, 0.015, sz, [0, 0, 0], 14);
      B.cyl(0.018, 0.84, br, sx, 0.44, sz, [0, 0, 0], 10);
      B.ball(0.032, br, sx, 0.88, sz);
    }
    g.add(B.done(true));
    const ropeMat = new THREE.MeshStandardMaterial({ color: "#68232E", roughness: 0.9 });
    for (const [a, b] of [[[-1.05, 0.82, 0.95], [1.05, 0.82, 0.95]], [[-1.05, 0.82, -0.95], [-1.05, 0.82, 0.95]], [[1.05, 0.82, -0.95], [1.05, 0.82, 0.95]]] as const) {
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(...a), new THREE.Vector3((a[0] + b[0]) / 2, 0.64, (a[2] + b[2]) / 2), new THREE.Vector3(...b)]), 16, 0.018, 8, false), ropeMat));
    }
    g.add(buildMuseumVitrine());
    const pt = new THREE.PointLight("#A9D2FF", 10, 18, 1.3); pt.position.set(-2.2, 3.6, 2.4); g.add(pt);
    const fill = new THREE.PointLight("#FFE3B3", 5.5, 14, 1.4); fill.position.set(2.4, 3.2, -1.6); g.add(fill);
  }

  // 2. BOILER ROOM (29 Scotch boilers, 2100K orange glow, riveted iron catwalk & brass 215 PSI gauges!)
  {
    const g = mk("boiler");
    const iron = darkRivetedIronMat(3, 3, "#343B45");
    const fire = new THREE.MeshBasicMaterial({ color: "#FF7F1F", toneMapped: false });
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(10, 24).rotateX(-Math.PI / 2), darkRivetedIronMat(2, 2, "#262C34")));
    const B = new Builder();
    B.box(10, 0.3, 24, iron, 0, 5.2, 0, 0.01);
    for (let r = 0; r < 5; r++) {
      const rz = 4.2 - r * 3.1;
      for (const s of [-1, 1]) {
        B.cyl(1.48, 2.2, iron, s * 3.35, 1.95, rz, [0, 0, Math.PI / 2], 22);
        for (const fz of [-0.72, 0, 0.72]) B.box(0.14, 0.42, 0.36, fire, s * 2.2, 1.3, rz + fz, 0.01);
        const dial = new THREE.Mesh(new THREE.CircleGeometry(0.18, 18), boilerGaugeMat());
        dial.position.set(s * 2.18, 2.75, rz); dial.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; g.add(dial);
      }
      B.cyl(0.36, 5.2, iron, 0, 4.4, rz, [0, 0, Math.PI / 2], 14);
      const pt = new THREE.PointLight("#FF9238", 13, 13, 1.4); pt.position.set(0, 1.7, rz); g.add(pt);
    }
    g.add(B.done(true));
  }

  // 3. G-DECK CABIN (3-map walls, >= 26 cm head clearance, real animated ocean & clouds through porthole!)
  const cabinWire = new THREE.Group();
  {
    const g = mk("cabin");
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.6).rotateX(-Math.PI / 2), dampDeckWoodMat()));
    const back = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.78), rivetedCabinWallMat(2, 1)); back.position.set(0, 1.39, -2.2); g.add(back);
    const lW = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.78), rivetedCabinWallMat(3, 1)); lW.position.set(-2.05, 1.39, 0.1); lW.rotation.y = Math.PI / 2; g.add(lW);
    const rW = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.78), rivetedCabinWallMat(3, 1)); rW.position.set(2.05, 1.39, 0.1); rW.rotation.y = -Math.PI / 2; g.add(rW);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.6).rotateX(Math.PI / 2), darkRivetedIronMat(2, 2, "#38404B")); ceil.position.set(0, 2.75, 0.1); g.add(ceil);

    const lb = buildBunkSafe(-1, "#753130"); lb.position.set(-1.58, 0, -0.32);
    const rb = buildBunkSafe(1, "#304B70"); rb.position.set(1.58, 0, -0.32);
    g.add(lb, rb);

    // Porthole opening onto animated drifting cloud sky + rolling dark Atlantic ocean!
    const portRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.048, 12, 32), brassMat("#AD843D"));
    portRing.position.set(-0.56, 1.62, -2.16); g.add(portRing);
    const pBacking = new THREE.Mesh(new THREE.CircleGeometry(0.29, 32), new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: `uniform float uTime; varying vec2 vUv;
        void main(){
          float w = 0.36 + 0.03 * sin(vUv.x * 16.0 + uTime * 2.1) + 0.02 * cos(vUv.x * 28.0 - uTime * 1.6);
          vec3 sky = mix(vec3(0.14,0.26,0.46), vec3(0.06,0.12,0.26), vUv.y);
          float cl = smoothstep(0.45, 0.8, sin(vUv.x * 9.0 + uTime * 0.25) * cos(vUv.y * 12.0));
          sky = mix(sky, vec3(0.42,0.58,0.82), cl * 0.45 * step(w, vUv.y));
          // Soft lunar atmospheric halo instead of flat white disc!
          float mh = pow(max(0.0, 1.0 - distance(vUv, vec2(0.68, 0.72)) * 2.2), 3.0);
          sky += vec3(0.76, 0.86, 1.0) * mh * 0.55;
          vec3 sea = mix(vec3(0.02,0.06,0.14), vec3(0.1,0.24,0.42), smoothstep(0.0, w, vUv.y));
          float foam = smoothstep(0.015, 0.0, abs(vUv.y - w));
          vec3 col = vUv.y < w ? sea + vec3(0.6,0.78,0.95) * foam * 0.65 : sky;
          gl_FragColor = vec4(col, 1.0);
        }`,
    }));
    pBacking.position.set(-0.56, 1.62, -2.18); animatedOceans.push(pBacking); g.add(pBacking);

    const wash = buildWashbasinAndCalendar(); wash.position.set(0.32, 0, -2.18); g.add(wash);
    const toy = buildToyBoat(0.95); toy.position.set(1.48, 0.54, -0.18); toy.rotation.y = -0.58; g.add(toy);
    const stool = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.42), dampDeckWoodMat()); stool.position.set(0.88, 0.08, -0.28); g.add(stool);
    const coin = buildNotchedCoin(0.62); coin.position.set(-0.56, 1.44, 0.28); coin.rotation.set(0.08, 0.25, -0.12); coin.name = "spinCoin"; coin.visible = false; g.add(coin);
    coinRef = coin;

    const lan = new THREE.PointLight("#FFB868", 8.5, 6.5, 1.5); lan.position.set(0, 2.28, -0.2); g.add(lan);
    const rim = new THREE.PointLight("#7BB6FF", 5.5, 5.5, 1.6); rim.position.set(-0.56, 1.62, -1.72); g.add(rim);

    // Subtle holographic cyan wireframe lattice (NO boxy filled cards!)
    cabinWire.add(new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.65, 4.4, 12, 8, 12), new THREE.MeshBasicMaterial({ color: "#00E5FF", wireframe: true, transparent: true, opacity: 0.24, toneMapped: false })));
    cabinWire.position.set(0, 1.32, 0); cabinWire.visible = false; g.add(cabinWire);
  }

  // 4. CORRIDOR & LOCKED STEEL GATE (11:03 PM Brass Clock + Steward Miller!)
  {
    const g = mk("corridor");
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(4.2, 16).rotateX(-Math.PI / 2), dampDeckWoodMat()));
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(16, 2.85), rivetedCabinWallMat(6, 1));
      w.position.set(s * 2.05, 1.425, -2); w.rotation.y = -s * Math.PI / 2; g.add(w);
    }
    const back = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.85), darkRivetedIronMat(2, 1, "#2A3240"));
    back.position.set(0, 1.425, -9.8); g.add(back);
    // D5 FIX: Solid riveted corridor ceiling (NO open night sky peeking above steel gate!)
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 16).rotateX(Math.PI / 2), darkRivetedIronMat(2, 5, "#313B4B"));
    ceil.position.set(0, 2.85, -2); g.add(ceil);
    const B = new Builder();
    const steel = darkRivetedIronMat(1, 2, "#39424E");
    for (let bx = -1.8; bx <= 1.8; bx += 0.24) B.cyl(0.025, 2.6, steel, bx, 1.3, -2.5, [0, 0, 0], 8);
    B.box(3.8, 0.08, 0.08, steel, 0, 1.05, -2.5, 0.01);
    B.box(3.8, 0.08, 0.08, steel, 0, 2.35, -2.5, 0.01);
    // Overhead bulkhead lamp fixtures
    const bulbMat = new THREE.MeshBasicMaterial({ color: "#FFE6AE", toneMapped: false });
    for (const lz of [-0.6, -4.4]) {
      B.cyl(0.14, 0.08, steel, 0, 2.81, lz, [0, 0, 0], 14);
      B.ball(0.08, bulbMat, 0, 2.74, lz);
    }
    g.add(B.done(true));
    const clk = buildCorridorClock(11, 3, "11:03"); clk.position.set(-1.35, 2.02, -2.42); g.add(clk);
    const l1 = new THREE.PointLight("#FFCA82", 8.5, 9, 1.5); l1.position.set(0, 2.45, -1.2); g.add(l1);
    const l2 = new THREE.PointLight("#77B0FF", 5.5, 8, 1.5); l2.position.set(0, 2.2, -5.0); g.add(l2);
  }

  // 5. BOAT DECK (11:16 PM — Animated North Atlantic Ocean + Drifting Cloud Sky + Distant Iceberg!)
  {
    const g = mk("boat_deck");
    const sky = buildCloudSkyDome(false); animatedSkies.push(sky); g.add(sky);
    const ocean = buildAnimatedOceanPlane(180, 180, false); ocean.position.y = -2.2; animatedOceans.push(ocean); g.add(ocean);
    const berg = buildIceberg(1.2); berg.position.set(16, -2.0, -34); g.add(berg);
    const B = new Builder();
    B.box(6.5, 0.2, 22, dampDeckWoodMat(), 0, -0.1, 0, 0.01);
    B.box(2.2, 3.2, 18, rivetedCabinWallMat(5, 1), -2.9, 1.6, 0, 0.02);
    const rail = new THREE.MeshStandardMaterial({ color: "#E5E2DC", roughness: 0.5 });
    B.box(0.08, 0.08, 22, rail, 3.15, 1.05, 0, 0.01);
    for (let rz = -9; rz <= 9; rz += 2.2) B.cyl(0.04, 1.05, rail, 3.15, 0.525, rz, [0, 0, 0], 8);
    g.add(B.done(true));
    // D7 FIX: Twin white Harland & Wolff steel davits + ropes holding boat cleanly to deck!
    const dBoat = buildLifeboat(0.85); dBoat.position.set(2.35, 1.35, -3.5); dBoat.rotation.y = Math.PI / 2; g.add(dBoat);
    const davitMat = new THREE.MeshStandardMaterial({ color: "#EAE6DF", roughness: 0.45 });
    const ropeMat = new THREE.MeshStandardMaterial({ color: "#C2AA7B", roughness: 0.92 });
    for (const dz of [-4.75, -2.25]) {
      const arm = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(3.05, 0.0, dz), new THREE.Vector3(3.02, 2.35, dz), new THREE.Vector3(2.38, 2.75, dz)]), 16, 0.065, 8, false);
      g.add(new THREE.Mesh(arm, davitMat));
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.15, 6), ropeMat).translateX(2.38).translateY(2.22).translateZ(dz));
    }
    g.add(new THREE.PointLight("#FFCF8A", 7, 10, 1.4).translateX(-1.5).translateY(2.6));
    g.add(new THREE.PointLight("#8EC2FF", 9, 25, 1.1).translateX(4).translateY(5).translateZ(-4));
  }

  // 6. BRIDGE WHEELHOUSE (Captain Smith, Murdoch, Lightoller, Telegraph, Chalk Table + Iceberg ahead!)
  {
    const g = mk("bridge");
    const sky = buildCloudSkyDome(false); animatedSkies.push(sky); g.add(sky);
    const ocean = buildAnimatedOceanPlane(180, 180, false); ocean.position.set(0, -3.5, -35); animatedOceans.push(ocean); g.add(ocean);
    const berg = buildIceberg(1.4); berg.position.set(3.5, -3.0, -32); g.add(berg);
    const B = new Builder();
    const mah = mahoganyMat();
    B.box(8.5, 0.2, 5.5, dampDeckWoodMat(), 0, -0.1, 0, 0.01);
    B.box(8.5, 1.0, 0.2, mah, 0, 0.5, -2.6, 0.01);
    for (let wx = -3.8; wx <= 3.8; wx += 1.9) B.box(0.14, 2.0, 0.22, mah, wx, 2.0, -2.6, 0.01);
    B.box(8.5, 0.22, 5.5, mah, 0, 3.0, 0, 0.01);
    g.add(B.done(true));
    const tel = buildEngineTelegraph(); tel.position.set(1.55, 0, -1.65); g.add(tel);
    const tbl = buildChartTable(); tbl.position.set(-0.65, 0, -0.95); g.add(tbl);
    g.add(new THREE.PointLight("#FFBD70", 8.5, 9, 1.4).translateY(2.6).translateZ(-0.5));
    g.add(new THREE.PointLight("#82B8FF", 7, 14, 1.2).translateY(2.1).translateZ(-4.5));
  }

  // 7. BRIG CELL (Rising animated floodwater + copper steam pipe + pressurized steam jet!)
  {
    const g = mk("brig");
    const iron = darkRivetedIronMat(3, 2, "#323A46");
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(5, 5).rotateX(-Math.PI / 2), iron));
    for (const [px, pz, ry] of [[0, -2.4, 0], [-2.4, 0, Math.PI / 2], [2.4, 0, -Math.PI / 2]] as const) {
      const w = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.8), iron); w.position.set(px, 1.4, pz); w.rotation.y = ry; g.add(w);
    }
    const B = new Builder();
    for (let bx = -2.0; bx <= 2.0; bx += 0.26) B.cyl(0.03, 2.7, iron, bx, 1.35, -0.75, [0, 0, 0], 10);
    B.cyl(0.055, 4.8, brassMat("#C97C46"), 0, 2.18, -0.75, [0, 0, Math.PI / 2], 14);
    g.add(B.done(true));
    // D8 FIX: Soft layered steam cloud puffs (NO flat white triangle cone!) + strong moody lighting!
    const puffMat = new THREE.MeshBasicMaterial({ color: "#DCEEFF", transparent: true, opacity: 0.28, depthWrite: false });
    for (const [px, py, pz, rr] of [[0.35, 2.02, -0.72, 0.14], [0.42, 1.84, -0.68, 0.22], [0.54, 1.66, -0.62, 0.29], [0.68, 1.48, -0.58, 0.34]] as const) {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(rr, 12, 10), puffMat).translateX(px).translateY(py).translateZ(pz));
    }
    const flood = buildAnimatedOceanPlane(5.0, 5.0, false); flood.position.y = 0.36; animatedOceans.push(flood); g.add(flood);
    g.add(new THREE.PointLight("#FFBD72", 22, 10, 1.2).translateX(-0.9).translateY(2.35).translateZ(0.6));
    g.add(new THREE.PointLight("#8EC5FF", 16, 10, 1.2).translateX(1.1).translateY(1.55).translateZ(0.2));
    g.add(new THREE.PointLight("#FFD28E", 10, 8, 1.3).translateX(0.0).translateY(1.5).translateZ(-1.6));
  }

  // 8. 3RD-CLASS LOUNGE (12:45 AM tilting floor + oak bench!)
  {
    const g = mk("lounge");
    g.rotation.z = -0.14;
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(8, 6).rotateX(-Math.PI / 2), dampDeckWoodMat()));
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.0), rivetedCabinWallMat(4, 1)); back.position.set(0, 1.5, -2.8); g.add(back);
    const B = new Builder(); B.box(2.2, 0.48, 0.56, mahoganyMat(), 0.7, 0.24, -1.8, 0.02); B.box(2.2, 0.65, 0.08, mahoganyMat(), 0.7, 0.75, -2.06, 0.02); g.add(B.done(true));
    g.add(new THREE.PointLight("#FFC278", 9.0, 10, 1.3).translateY(2.4).translateZ(-0.2));
  }

  // 9. COLLAPSIBLE A (1:45 AM Boat Deck — Lifeboat, Frayed Hemp Rope, 40-ton Funnel, Distress Rockets!)
  {
    const g = mk("collapsible");
    g.rotation.z = -0.18;
    const sky = buildCloudSkyDome(false); animatedSkies.push(sky); g.add(sky);
    const ocean = buildAnimatedOceanPlane(180, 180, false); ocean.position.y = -2.8; animatedOceans.push(ocean); g.add(ocean);
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(12, 12).rotateX(-Math.PI / 2), dampDeckWoodMat()));
    const boat = buildLifeboat(1.0); boat.position.set(1.2, 1.15, -1.4); g.add(boat);
    // Colossal leaning 40-ton forward iron funnel with black White Star cap band!
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.25, 6.5, 22), new THREE.MeshStandardMaterial({ color: "#C9934F", roughness: 0.6 }));
    funnel.position.set(-2.4, 3.4, -3.5); funnel.rotation.z = -0.45; g.add(funnel);
    // D9 FIX: Riveted iron funnel seam bands + steel guy-wires + twin davit arms for lifeboat!
    const bandMat = new THREE.MeshStandardMaterial({ color: "#2D333C", roughness: 0.55, metalness: 0.65 });
    for (const dy of [-1.4, 0.2, 1.7]) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(1.22 - dy * 0.02, 1.24 - dy * 0.02, 0.14, 22), bandMat);
      band.position.set(-2.4 + Math.sin(0.45) * dy, 3.4 + Math.cos(0.45) * dy, -3.5);
      band.rotation.z = -0.45; g.add(band);
    }
    const fCap = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.14, 1.25, 22), new THREE.MeshStandardMaterial({ color: "#151820", roughness: 0.65 }));
    fCap.position.set(-3.55, 5.85, -3.5); fCap.rotation.z = -0.45; g.add(fCap);
    for (const dz of [-2.4, -0.4]) {
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(2.85, 0.0, dz), new THREE.Vector3(2.75, 2.2, dz), new THREE.Vector3(1.5, 2.55, dz)]), 14, 0.06, 8, false), new THREE.MeshStandardMaterial({ color: "#E6E2D8", roughness: 0.5 })));
    }
    // Frayed davit hemp rope linking davit arm down to boat
    const rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.4, 2.8, -0.4), new THREE.Vector3(0.55, 1.9, -0.85), new THREE.Vector3(0.75, 1.2, -1.2)]), 16, 0.025, 8, false), new THREE.MeshStandardMaterial({ color: "#B89A68", roughness: 0.96 }));
    g.add(rope);
    // Distress flare rocket bursts overhead!
    for (const [rx, ry, rz] of [[-1.5, 4.5, -6], [2.2, 5.1, -7]] as const) {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), new THREE.MeshBasicMaterial({ color: "#FFFFFF", toneMapped: false })).translateX(rx).translateY(ry).translateZ(rz));
      const fl = new THREE.PointLight("#E8F4FF", 12, 22, 1.1); fl.position.set(rx, ry, rz); g.add(fl);
    }
    g.add(new THREE.PointLight("#FFBB68", 8, 12, 1.4).translateY(2.2).translateZ(1.0));
  }

  // 10. STERN SINKING (2:18 AM — Titanic Cutaway Breakup + Iceberg glow!)
  {
    const g = mk("stern");
    const sky = buildCloudSkyDome(false); animatedSkies.push(sky); g.add(sky);
    const ocean = buildAnimatedOceanPlane(180, 180, false); animatedOceans.push(ocean); g.add(ocean);
    const berg = buildIceberg(1.1); berg.position.set(-14, -0.5, -24); g.add(berg);
    const cut = buildTitanicCutaway(1.15); cut.position.set(0, 0.35, -3.5); cut.rotation.z = 0.22; g.add(cut);
    g.add(new THREE.PointLight("#78E4FF", 18, 36, 1.0).translateY(5.5).translateZ(5));
    g.add(new THREE.PointLight("#B2D2FF", 12, 32, 1.1).translateX(-8).translateY(6).translateZ(-6));
  }

  // 11. OPEN OCEAN RESCUE (Mahogany Wardrobe Door + Oarlock + Lifeboat 14!)
  {
    const g = mk("ocean");
    const sky = buildCloudSkyDome(false); animatedSkies.push(sky); g.add(sky);
    const ocean = buildAnimatedOceanPlane(180, 180, false); animatedOceans.push(ocean); g.add(ocean);
    const door = buildMahoganyDoor(); door.position.set(0, 0.05, 0); g.add(door);
    const lb = buildLifeboat(0.95); lb.position.set(4.6, 0.02, -4.5); lb.rotation.y = 0.55; g.add(lb);
    g.add(new THREE.PointLight("#A8D2FF", 18, 30, 1.0).translateX(1.5).translateY(5.5).translateZ(4));
    g.add(new THREE.PointLight("#FFD27D", 14, 18, 1.2).translateX(4.2).translateY(1.8).translateZ(-3.8));
  }

  // 12. CARPATHIA GOLDEN SUNRISE (Statue of Liberty silhouette + Tommy reunion + Coin!)
  {
    const g = mk("carpathia");
    const sky = buildCloudSkyDome(true); animatedSkies.push(sky); g.add(sky);
    const ocean = buildAnimatedOceanPlane(180, 180, true); ocean.position.y = -2.2; animatedOceans.push(ocean); g.add(ocean);
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(12, 8).rotateX(-Math.PI / 2), dampDeckWoodMat()));
    const B = new Builder();
    const rail = new THREE.MeshStandardMaterial({ color: "#E9DFCF", roughness: 0.5 });
    B.box(12, 0.08, 0.08, rail, 0, 1.02, -3.85, 0.01);
    for (let rx = -5; rx <= 5; rx += 2) B.cyl(0.04, 1.02, rail, rx, 0.51, -3.85, [0, 0, 0], 8);
    g.add(B.done(true));
    // D10 FIX: Connected sculptural Statue of Liberty silhouette (NO detached floating arm!)
    const lib = new THREE.Group(); lib.position.set(-4.5, -2.2, -24);
    const lMat = new THREE.MeshBasicMaterial({ color: "#2D4259" });
    lib.add(new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.2, 3.8), lMat).translateY(0.6)); // Liberty Island base
    lib.add(new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.4, 2.1), lMat).translateY(2.8)); // granite pedestal
    lib.add(new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.35, 2.5), lMat).translateY(4.5)); // observation gallery
    lib.add(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.92, 3.6, 10), lMat).translateY(6.4)); // draped robe body
    lib.add(new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), lMat).translateY(8.5)); // head
    // 7-ray crown spikes
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.34;
      lib.add(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.65, 5), lMat).translateX(Math.sin(a) * 0.55).translateY(8.75 + Math.cos(a) * 0.25).rotateZ(-a));
    }
    // Connected raised right arm emerging straight from shoulder (x=0.38, y=7.6) up to torch!
    const armCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0.38, 7.6, 0), new THREE.Vector3(0.82, 8.6, 0), new THREE.Vector3(1.12, 9.7, 0)]);
    lib.add(new THREE.Mesh(new THREE.TubeGeometry(armCurve, 10, 0.17, 8, false), lMat));
    lib.add(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.14, 0.35, 10), lMat).translateX(1.12).translateY(9.82)); // torch cup
    lib.add(new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), new THREE.MeshBasicMaterial({ color: "#FFE8A8", toneMapped: false })).translateX(1.12).translateY(10.18)); // glowing flame
    g.add(lib);
    g.add(new THREE.PointLight("#FFD18C", 12, 26, 1.1).translateX(-4).translateY(6).translateZ(-6));
    g.add(new THREE.PointLight("#FFE4B8", 6, 16, 1.3).translateX(2).translateY(3).translateZ(3));
  }

  const cutawayObj = buildTitanicCutaway(1.0);
  cutawayObj.visible = false;
  groups.stern.add(cutawayObj);

  return { groups, animatedOceans, animatedSkies, cabinWire, cutawayObj, spinCoin: coinRef };
}
