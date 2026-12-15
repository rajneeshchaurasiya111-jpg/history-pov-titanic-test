// Textured 3D Historical Sets for Episode 01 (Titanic 1912)
// Enforces PBR surface grain, rivets, condensation, zero literal room signboards,
// 4-6 dense prop corners per set, and 3-layer foreground/midground/background parallax.

export interface PbrMaterialSpec {
  id: string;
  baseHex: string;
  roughness: number;
  metalness: number;
  proceduralDetail: 'riveted_damp_iron' | 'weathered_teak_planks' | 'polished_mahogany' | 'frosted_steel_plate' | 'tarnished_brass' | 'frayed_hemp_rope';
  valueJitter: number;
  hueJitterDeg: number;
}

export interface SetPropCluster {
  id: string;
  layer: 'foreground_parallax' | 'midground_action' | 'background_depth';
  position: [number, number, number];
  size: [number, number, number];
  materialId: string;
  description: string;
}

export interface HistoricalSetSpec {
  setId: 'g_deck_cabin' | 'e_deck_gate' | 'bridge_wheelhouse' | 'brig_cell' | 'boat_deck_starboard' | 'atlantic_debris_field';
  allowLiteralSignboards: false;
  fogDensity: number;
  fogColorHex: string;
  floorY: number;
  propClusters: SetPropCluster[];
}

export const TITANIC_MATERIALS: Record<string, PbrMaterialSpec> = {
  rivetedIron: {
    id: 'rivetedIron',
    baseHex: '#2B323B',
    roughness: 0.72,
    metalness: 0.65,
    proceduralDetail: 'riveted_damp_iron',
    valueJitter: 0.05,
    hueJitterDeg: 3,
  },
  weatheredTeak: {
    id: 'weatheredTeak',
    baseHex: '#5C4332',
    roughness: 0.82,
    metalness: 0.05,
    proceduralDetail: 'weathered_teak_planks',
    valueJitter: 0.05,
    hueJitterDeg: 3,
  },
  bridgeMahogany: {
    id: 'bridgeMahogany',
    baseHex: '#4A2518',
    roughness: 0.38,
    metalness: 0.12,
    proceduralDetail: 'polished_mahogany',
    valueJitter: 0.04,
    hueJitterDeg: 2,
  },
  tarnishedBrass: {
    id: 'tarnishedBrass',
    baseHex: '#B58938',
    roughness: 0.34,
    metalness: 0.88,
    proceduralDetail: 'tarnished_brass',
    valueJitter: 0.04,
    hueJitterDeg: 2,
  },
  frayedHemp: {
    id: 'frayedHemp',
    baseHex: '#9C825C',
    roughness: 0.92,
    metalness: 0.0,
    proceduralDetail: 'frayed_hemp_rope',
    valueJitter: 0.05,
    hueJitterDeg: 3,
  },
};

export const EP01_SETS: Record<string, HistoricalSetSpec> = {
  e_deck_gate: {
    setId: 'e_deck_gate',
    allowLiteralSignboards: false,
    fogDensity: 0.14,
    fogColorHex: '#1E242B',
    floorY: 0.0,
    propClusters: [
      { id: 'fg_overhead_steam_pipe', layer: 'foreground_parallax', position: [-1.4, 2.05, 1.8], size: [4.2, 0.14, 0.14], materialId: 'rivetedIron', description: 'Out-of-focus foreground steam pipe passing camera lens' },
      { id: 'mid_iron_gate', layer: 'midground_action', position: [0.45, 1.15, 0.0], size: [1.3, 2.3, 0.08], materialId: 'rivetedIron', description: 'Heavy barred steerage steel gate with brass padlock' },
      { id: 'mid_wrench_crate', layer: 'midground_action', position: [-1.1, 0.35, -0.35], size: [0.65, 0.7, 0.55], materialId: 'weatheredTeak', description: 'Maintenance timber crate holding 12-inch iron wrench' },
      { id: 'bg_corridor_clock', layer: 'background_depth', position: [0.0, 2.15, -3.2], size: [0.36, 0.36, 0.08], materialId: 'tarnishedBrass', description: 'Corroded brass corridor clock reading 11:03 PM' },
      { id: 'bg_bulkhead_valves', layer: 'background_depth', position: [-1.25, 1.4, -2.6], size: [0.4, 0.9, 0.25], materialId: 'tarnishedBrass', description: 'Pressure gauges and iron shutoff wheels' },
    ],
  },
  bridge_wheelhouse: {
    setId: 'bridge_wheelhouse',
    allowLiteralSignboards: false,
    fogDensity: 0.10,
    fogColorHex: '#0B192C',
    floorY: 0.0,
    propClusters: [
      { id: 'fg_window_mullion', layer: 'foreground_parallax', position: [-1.6, 1.3, 1.7], size: [0.12, 2.5, 0.12], materialId: 'bridgeMahogany', description: 'Foreground bridge glass frame creating depth parallax' },
      { id: 'mid_chart_table', layer: 'midground_action', position: [-0.2, 0.88, 0.1], size: [1.5, 0.88, 0.85], materialId: 'bridgeMahogany', description: 'Navigation chart table with chalk trajectory diagram' },
      { id: 'mid_engine_telegraph', layer: 'midground_action', position: [1.15, 1.1, -0.15], size: [0.32, 1.2, 0.32], materialId: 'tarnishedBrass', description: 'Twin brass engine order telegraphs' },
      { id: 'bg_helm_wheel', layer: 'background_depth', position: [0.0, 1.15, -1.8], size: [0.95, 0.95, 0.2], materialId: 'bridgeMahogany', description: 'Teak and brass ship steering wheel' },
      { id: 'bg_binnacle_compass', layer: 'background_depth', position: [0.0, 1.05, -1.2], size: [0.38, 1.05, 0.38], materialId: 'tarnishedBrass', description: 'Glowing emerald-lit magnetic compass binnacle' },
    ],
  },
  boat_deck_starboard: {
    setId: 'boat_deck_starboard',
    allowLiteralSignboards: false,
    fogDensity: 0.16,
    fogColorHex: '#111827',
    floorY: 0.0,
    propClusters: [
      { id: 'fg_coiled_frozen_rope', layer: 'foreground_parallax', position: [-1.35, 0.35, 1.9], size: [0.75, 0.45, 0.75], materialId: 'frayedHemp', description: 'Frost-dusted hemp rope coil in foreground' },
      { id: 'mid_collapsible_a_davit', layer: 'midground_action', position: [0.85, 1.4, -0.1], size: [1.8, 2.2, 1.1], materialId: 'rivetedIron', description: 'Starboard davit arm suspending Collapsible A on frayed rope' },
      { id: 'mid_promenade_windows', layer: 'midground_action', position: [-1.6, 1.35, -0.8], size: [0.25, 2.1, 3.6], materialId: 'bridgeMahogany', description: 'Warm glowing first-class promenade windows' },
      { id: 'bg_forward_funnel', layer: 'background_depth', position: [0.2, 4.5, -4.5], size: [2.4, 7.5, 2.4], materialId: 'rivetedIron', description: '40-ton forward iron funnel straining against snapped guy-wires' },
    ],
  },
};
