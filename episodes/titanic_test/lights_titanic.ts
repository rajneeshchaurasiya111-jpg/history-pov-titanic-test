// titanic_test · CALIBRATED 1912 MOOD LIGHTING (zero pure black #000, warm 2000–2400K practicals vs 7500K porthole rim).
import * as THREE from "three";
import { palette, mountLight, type Light } from "../../kit/light";
import type { SiteLight } from "../../kit/character/paint";

export type TitanicPlace = "museum" | "boiler" | "cabin" | "cutaway";

export interface TitanicMood {
  bg: string;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  sunDir: [number, number, number];
  sunColor: string;
  sunStrength: number;
  skyCol: string;
  groundCol: string;
  fill: number;
  exposure: number;
  charShadow: string;
  charShadowStrength: number;
  charKey: string;
  charAmbient: string;
}

export const MOODS: Record<TitanicPlace, TitanicMood> = {
  /** Quiet 21st-century maritime museum: cool slate-blue hall + crisp vitrine spotlight contrast */
  museum: {
    bg: "#182133",
    fogColor: "#1D283E",
    fogNear: 9,
    fogFar: 32,
    sunDir: [0.32, 0.88, 0.42],
    sunColor: "#DCEBFF",
    sunStrength: 1.55,
    skyCol: "#6D8EC4",
    groundCol: "#2C3346",
    fill: 0.95,
    exposure: 1.08,
    charShadow: "#141B2D",
    charShadowStrength: 0.52,
    charKey: "#EBF3FF",
    charAmbient: "#8094BA",
  },
  /** Boiler Room 29-boiler rumble: fierce 2100K amber furnace glow with deep brown-navy shadows */
  boiler: {
    bg: "#211618",
    fogColor: "#2E1C1A",
    fogNear: 7,
    fogFar: 28,
    sunDir: [0.25, 0.48, 0.72],
    sunColor: "#FF9F4A",
    sunStrength: 1.4,
    skyCol: "#6A566B",
    groundCol: "#4A2416",
    fill: 0.82,
    exposure: 1.05,
    charShadow: "#241210",
    charShadowStrength: 0.54,
    charKey: "#FFC88A",
    charAmbient: "#7E5958",
  },
  /** G-Deck 3rd-class cabin: warm 2400K gimbal oil lantern vs icy 7500K porthole moonlight */
  cabin: {
    bg: "#1B2336",
    fogColor: "#232C42",
    fogNear: 4.5,
    fogFar: 18,
    sunDir: [-0.55, 0.58, 0.48],
    sunColor: "#B7D5FF", // icy moonlight directional fill
    sunStrength: 0.95,
    skyCol: "#7094CE",
    groundCol: "#5C4330",
    fill: 1.15,
    exposure: 1.12,
    charShadow: "#1E1826",
    charShadowStrength: 0.54,
    charKey: "#FFE2BA",
    charAmbient: "#9AAAD0",
  },
  /** 3D Titanic Blueprint Cutaway void: deep slate navy (never pure black!) + glowing cyan key */
  cutaway: {
    bg: "#0E1A30",
    fogColor: "#11223F",
    fogNear: 14,
    fogFar: 46,
    sunDir: [0.45, 0.66, 0.62],
    sunColor: "#D8F4FF",
    sunStrength: 1.85,
    skyCol: "#3E8CE0",
    groundCol: "#1E3050",
    fill: 1.1,
    exposure: 1.15,
    charShadow: "#0C182D",
    charShadowStrength: 0.45,
    charKey: "#DDF7FF",
    charAmbient: "#6B92C4",
  },
};

export interface TitanicLights {
  light: Light;
  apply: (place: TitanicPlace, cam: THREE.PerspectiveCamera, focus: THREE.Vector3) => TitanicMood;
  siteFor: (place: TitanicPlace, lamps: { pos: [number, number, number]; color: string; strength: number; reach: number }[]) => SiteLight;
}

export function mountTitanicLights(scene: THREE.Scene, gl: THREE.WebGLRenderer): TitanicLights {
  const pal = palette("#eef2f8", "#3d506e", "#00e5ff");
  const light = mountLight(scene, gl, pal, { sun: MOODS.cabin.sunDir, strength: 1.2, fill: 1.0, map: 2048, soft: 2.0 });
  gl.toneMapping = THREE.NeutralToneMapping;

  return {
    light,
    apply(place, cam, focus) {
      const m = MOODS[place];
      scene.background = new THREE.Color(m.bg);
      scene.fog = new THREE.Fog(m.fogColor, m.fogNear, m.fogFar);
      light.move(new THREE.Vector3(...m.sunDir));
      light.sun.color.set(m.sunColor);
      light.sun.intensity = m.sunStrength;
      light.sky.color.set(m.skyCol);
      light.sky.groundColor.set(m.groundCol);
      light.sky.intensity = m.fill;
      light.follow(focus, place === "cabin" ? 5.5 : 14);
      gl.toneMappingExposure = m.exposure;
      void cam;
      return m;
    },
    siteFor(place, lamps) {
      const m = MOODS[place];
      return { color: m.charKey, ambient: m.charAmbient, lamps };
    },
  };
}
