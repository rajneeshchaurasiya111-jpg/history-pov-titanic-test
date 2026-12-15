// titanic_test · DEDICATED 16:9 HERO PROPS MACRO SHEET (5 custom procedural PBR props in one crisp studio render!).
import React, { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  buildNotchedCoin,
  buildPocketWatch,
  buildTitanicCutaway,
  buildToyBoat,
  buildWashbasinAndCalendar,
  buildWrench,
} from "./props_titanic";
import { HEIGHT, WIDTH } from "./layout";

const InnerProps: React.FC = () => {
  const { camera, scene, gl, advance } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const [handle] = useState(() => delayRender("props_sheet init"));

  useMemo(() => {
    scene.background = new THREE.Color("#141E32");
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = 1.15;

    const key = new THREE.DirectionalLight("#FFE7C4", 2.2);
    key.position.set(4, 6, 8);
    scene.add(key);
    const rim = new THREE.DirectionalLight("#68B0FF", 1.1);
    rim.position.set(-5, 3, -4);
    scene.add(rim);
    scene.add(new THREE.HemisphereLight("#8FB6F0", "#38303E", 0.95));

    // Subtle display shelf grid divider
    const bar = new THREE.Mesh(
      new THREE.PlaneGeometry(14.5, 0.02),
      new THREE.MeshBasicMaterial({ color: "#00E5FF", transparent: true, opacity: 0.4, toneMapped: false })
    );
    bar.position.set(0, 0.05, 0.2);
    scene.add(bar);

    // 1. Rusted North Atlantic Pocket Watch (top-left)
    const watch = buildPocketWatch(8.2);
    watch.position.set(-4.3, 1.55, 0.0);
    watch.rotation.set(-0.18, 0.22, 0.05);
    scene.add(watch);

    // 2. Bolted "APRIL 14, 1912" Brass Calendar Plate + Porcelain Washbasin (top-center)
    const wash = buildWashbasinAndCalendar();
    wash.scale.setScalar(2.0);
    wash.position.set(-0.3, 0.05, -0.35);
    wash.rotation.y = -0.18;
    scene.add(wash);

    // 3. Tommy's Hand-Carved Wooden Toy Boat with 4 Spinning Wheels (top-right)
    const boat = buildToyBoat(4.4);
    boat.group.position.set(4.1, 1.15, 0.0);
    boat.group.rotation.set(0.18, -0.45, 0.02);
    scene.add(boat.group);

    // 4. Crooked Notched Brass Coin + 12-inch Rusted Iron Wrench (bottom-left)
    const coin = buildNotchedCoin(11.0);
    coin.position.set(-4.5, -1.65, 0.0);
    coin.rotation.set(0.12, -0.22, 0.2);
    scene.add(coin);

    const wrench = buildWrench(4.4);
    wrench.position.set(-2.35, -1.75, 0.0);
    wrench.rotation.set(0.1, 0.1, 0.72);
    scene.add(wrench);

    // 5. Full 3D RMS Titanic 16-Compartment Blueprint Cutaway (bottom-right)
    const cut = buildTitanicCutaway(0.68);
    cut.group.position.set(2.45, -2.05, 0.0);
    cut.group.rotation.set(0.12, -0.32, 0);
    scene.add(cut.group);
  }, [scene, gl]);

  useEffect(() => {
    advance(performance.now());
    requestAnimationFrame(() => {
      advance(performance.now());
      continueRender(handle);
    });
  }, [handle, advance]);

  cam.position.set(0, 0, 10.6);
  cam.lookAt(0, 0, 0);
  cam.fov = 38;
  cam.near = 0.1;
  cam.far = 100;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();

  return null;
};

export const PropsSheet16x9: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#141E32" }}>
    <ThreeCanvas
      width={WIDTH}
      height={HEIGHT}
      gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }}
      camera={{ fov: 38, near: 0.1, far: 100 }}
    >
      <InnerProps />
    </ThreeCanvas>

    <div style={{ position: "absolute", top: 20, left: 42, right: 42, display: "flex", justifyContent: "space-between", color: "#F4F8FF", fontFamily: "Georgia, serif" }}>
      <div style={{ fontSize: 30, fontWeight: 700 }}>
        CUSTOM HERO PROPS SHEET — <span style={{ color: "#00E5FF" }}>PROCEDURAL PBR + INKOUTLINE</span>
      </div>
      <div style={{ fontSize: 18, fontFamily: "monospace", color: "#A9C4E4" }}>
        ZERO BOXY PLACEHOLDERS · 16:9 MACRO AUDIT
      </div>
    </div>

    <div style={{ position: "absolute", top: 472, left: 75, width: 1770, display: "flex", justifyContent: "space-between", color: "#E6F1FF", fontFamily: "monospace", fontSize: 16 }}>
      <span style={{ background: "rgba(10,18,34,0.78)", padding: "5px 12px", borderRadius: 4 }}>1. Rusted Pocket Watch (Dial Stopped 2:20 AM)</span>
      <span style={{ background: "rgba(10,18,34,0.78)", padding: "5px 12px", borderRadius: 4 }}>2. Enamel Washbasin + &quot;APRIL 14, 1912&quot; Brass Plate</span>
      <span style={{ background: "rgba(10,18,34,0.78)", padding: "5px 12px", borderRadius: 4 }}>3. Hand-Carved Toy Boat (4 Spinning Wheels)</span>
    </div>

    <div style={{ position: "absolute", bottom: 32, left: 75, width: 1770, display: "flex", justifyContent: "space-between", color: "#E6F1FF", fontFamily: "monospace", fontSize: 16 }}>
      <span style={{ background: "rgba(10,18,34,0.78)", padding: "5px 12px", borderRadius: 4 }}>4. Crooked Notched Brass Coin + 12&quot; Rusted Wrench</span>
      <span style={{ background: "rgba(10,18,34,0.78)", padding: "5px 12px", borderRadius: 4 }}>5. 16-Compartment RMS Titanic Cutaway (29 Boilers · 4 Funnels)</span>
    </div>
  </AbsoluteFill>
);
