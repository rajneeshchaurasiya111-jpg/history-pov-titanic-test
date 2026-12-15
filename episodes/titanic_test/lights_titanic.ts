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
    bg: "#2A3A59",
    fogColor: "#263554",
    fogNear: 12,
    fogFar: 38,
    sunDir: [0.32, 0.88, 0.42],
    sunColor: "#E4F0FF",
    sunStrength: 1.85,
    skyCol: "#89ACE6",
    groundCol: "#3E4C68",
    fill: 1.55,
    exposure: 1.18,
    charShadow: "#192236",
    charShadowStrength: 0.52,
    charKey: "#F2F7FF",
    charAmbient: "#98AED6",
  },
  /** Boiler Room 29-boiler rumble: fierce 2100K amber furnace glow with deep brown-navy shadows */
  boiler: {
    bg: "#3B2622",
    fogColor: "#36221E",
    fogNear: 9,
    fogFar: 34,
    sunDir: [0.25, 0.48, 0.72],
    sunColor: "#FFAD5C",
    sunStrength: 1.75,
    skyCol: "#8A7694",
    groundCol: "#693822",
    fill: 1.42,
    exposure: 1.16,
    charShadow: "#281512",
    charShadowStrength: 0.54,
    charKey: "#FFD096",
    charAmbient: "#9A7472",
  },
  /** G-Deck 3rd-class cabin: warm 2400K gimbal oil lantern vs icy 7500K porthole moonlight */
  cabin: {
    bg: "#222E47",
    fogColor: "#1F2A42",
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
    bg: "#14284A",
    fogColor: "#122340",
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
