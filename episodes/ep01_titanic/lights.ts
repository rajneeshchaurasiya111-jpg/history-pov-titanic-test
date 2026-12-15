// Act-by-Act Three-Point Lighting & Color Script for Episode 01
// Enforces warm 2400K lantern key lights indoors vs freezing 7500K-8000K moonlight outdoors,
// tinted colored shadows (never flat grey), and visible practical light sources.

export interface ActLightingPalette {
  actNumber: 1 | 2 | 3 | 4;
  dominantBgHex: string;
  secondaryBgHex: string;
  keyLightColorHex: string;
  keyColorTempKelvin: number;
  rimLightColorHex: string;
  shadowTintHex: string;
  accentScanHex: string;
  ambientIntensity: number;
}

export const EP01_ACT_LIGHTING: Record<1 | 2 | 3 | 4, ActLightingPalette> = {
  1: {
    actNumber: 1,
    dominantBgHex: '#1E242B',
    secondaryBgHex: '#4A3525',
    keyLightColorHex: '#D97706',
    keyColorTempKelvin: 2400,
    rimLightColorHex: '#FBBF24',
    shadowTintHex: '#3F221B',
    accentScanHex: '#00E5FF',
    ambientIntensity: 0.28,
  },
  2: {
    actNumber: 2,
    dominantBgHex: '#0B192C',
    secondaryBgHex: '#1E3A5F',
    keyLightColorHex: '#7DD3FC',
    keyColorTempKelvin: 7500,
    rimLightColorHex: '#38BDF8',
    shadowTintHex: '#2C2D3E',
    accentScanHex: '#10B981',
    ambientIntensity: 0.24,
  },
  3: {
    actNumber: 3,
    dominantBgHex: '#111827',
    secondaryBgHex: '#0F4C5C',
    keyLightColorHex: '#F8FAFC',
    keyColorTempKelvin: 6200,
    rimLightColorHex: '#7DD3FC',
    shadowTintHex: '#1E293B',
    accentScanHex: '#DC2626',
    ambientIntensity: 0.32,
  },
  4: {
    actNumber: 4,
    dominantBgHex: '#030712',
    secondaryBgHex: '#1E293B',
    keyLightColorHex: '#E2E8F0',
    keyColorTempKelvin: 8000,
    rimLightColorHex: '#F59E0B',
    shadowTintHex: '#0F172A',
    accentScanHex: '#F59E0B',
    ambientIntensity: 0.22,
  },
};

export function getActForFrame(frame: number): 1 | 2 | 3 | 4 {
  const f = Math.floor(frame);
  if (f < 6300) return 1;
  if (f < 12600) return 2;
  if (f < 19800) return 3;
  return 4;
}
