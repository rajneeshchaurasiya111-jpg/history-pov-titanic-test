// 16:9 Widescreen Camera Blocking, 4-6 Second Visual Beat Rule & Prop Contact Geometry

export type ShotType = 'ECU' | 'MCU' | 'OTS' | 'LOW' | 'DUTCH' | 'TRACK' | 'CRANE';

export interface CameraBeat {
  id: string;
  startFrame: number;
  endFrame: number;
  shotType: ShotType;
  fovDeg: number;
  camStartPos: [number, number, number];
  camEndPos: [number, number, number];
  lookAt: [number, number, number];
  dutchRollDeg: number;
  impactShakeFrames?: [number, number];
}

export interface PropGripConstraint {
  propId: string;
  holderId: string;
  handSocketOffset: [number, number, number];
  maxContactErrorMeters: number;
}

export const MAX_STATIC_HOLD_FRAMES = 180; // 6.0 seconds at 30 fps

export const EP01_PROP_GRIPS: PropGripConstraint[] = [
  { propId: 'notched_crooked_brass_coin', holderId: 'protagonist', handSocketOffset: [0.02, -0.01, 0.01], maxContactErrorMeters: 0.008 },
  { propId: 'twelve_inch_iron_wrench', holderId: 'protagonist', handSocketOffset: [0.0, -0.04, 0.02], maxContactErrorMeters: 0.01 },
  { propId: 'carved_wooden_toy_boat', holderId: 'tommy', handSocketOffset: [0.01, 0.0, 0.02], maxContactErrorMeters: 0.01 },
  { propId: 'iron_passkey_ring', holderId: 'miller', handSocketOffset: [0.0, -0.05, 0.01], maxContactErrorMeters: 0.01 },
  { propId: 'navigation_chalk_stick', holderId: 'protagonist', handSocketOffset: [0.01, -0.01, 0.01], maxContactErrorMeters: 0.008 },
];

export const EP01_CAMERA_BEATS: CameraBeat[] = [
  {
    id: 'B01_MATCH_FLARE_ECU',
    startFrame: 0,
    endFrame: 150,
    shotType: 'ECU',
    fovDeg: 50,
    camStartPos: [-0.35, 1.15, 1.1],
    camEndPos: [-0.35, 1.15, 1.25],
    lookAt: [-0.35, 1.12, 0.0],
    dutchRollDeg: 0,
  },
  {
    id: 'B02_CABIN_DOLLY_OUT',
    startFrame: 150,
    endFrame: 330,
    shotType: 'MCU',
    fovDeg: 55,
    camStartPos: [-0.35, 1.15, 1.25],
    camEndPos: [-0.15, 1.22, 2.35],
    lookAt: [-0.15, 1.05, 0.0],
    dutchRollDeg: 0,
  },
  {
    id: 'B03_TOMMY_OTS',
    startFrame: 330,
    endFrame: 495,
    shotType: 'OTS',
    fovDeg: 54,
    camStartPos: [-0.62, 1.18, 0.85],
    camEndPos: [-0.58, 1.18, 0.72],
    lookAt: [0.55, 0.95, -0.4],
    dutchRollDeg: 0,
  },
  {
    id: 'B04_COIN_FLIP_MACRO',
    startFrame: 495,
    endFrame: 630,
    shotType: 'ECU',
    fovDeg: 48,
    camStartPos: [-0.32, 1.08, 0.65],
    camEndPos: [-0.32, 1.12, 0.58],
    lookAt: [-0.32, 1.08, 0.15],
    dutchRollDeg: 0,
  },
  {
    id: 'B18_ICEBERG_IMPACT_SHAKE',
    startFrame: 12540,
    endFrame: 12600,
    shotType: 'MCU',
    fovDeg: 56,
    camStartPos: [0.0, 1.2, 1.8],
    camEndPos: [0.0, 1.2, 1.72],
    lookAt: [0.0, 1.15, 0.0],
    dutchRollDeg: 4.5,
    impactShakeFrames: [12570, 12582],
  },
  {
    id: 'B29_BOAT_DECK_DUTCH_20',
    startFrame: 17550,
    endFrame: 17715,
    shotType: 'DUTCH',
    fovDeg: 62,
    camStartPos: [0.0, 1.35, 3.1],
    camEndPos: [0.15, 1.32, 2.75],
    lookAt: [0.0, 1.1, 0.0],
    dutchRollDeg: 20.0,
  },
];
