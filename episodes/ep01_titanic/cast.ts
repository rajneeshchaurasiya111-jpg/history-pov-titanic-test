// Custom Historical Character Definitions & 20-Expression Catalogue (1912 Titanic)
// Preserves signature stylized 2D card silhouette (oval head, pill torso, plum ink #321D26)
// while enforcing strict 1912 social-class dress codes and 2.5D compositing integration.

export type HistoricalExpression =
  | 'neutral_alert'
  | 'iq_scan'
  | 'calculating'
  | 'deduction_lock'
  | 'alert_shock'
  | 'cold_shiver'
  | 'claustrophobic_dread'
  | 'desperate_shout'
  | 'gruff_glare'
  | 'caught_panic'
  | 'arrogant_sneer'
  | 'weary_pride'
  | 'protective_warmth'
  | 'tearful_goodbye'
  | 'exhausted_relief';

export interface EraDressRule {
  socialClass: 'steerage_1912' | 'child_immigrant_1912' | 'white_star_steward' | 'naval_officer_1912' | 'edwardian_first_class';
  fabricTexture: 'coarse_herringbone_wool' | 'chunky_handknit_wool' | 'brushed_navy_serge' | 'gold_braid_greatcoat' | 'beaver_fur_broadcloth';
  primaryHex: string;
  secondaryHex: string;
  trimHex: string;
  footwearStyle: 'muddy_lace_boots' | 'scuffed_child_boots' | 'bulging_steward_boot' | 'polished_officer_boots' | 'patent_dress_shoes';
  hatType: 'none' | 'tweed_flat_cap' | 'white_star_officer_cap' | 'silk_top_hat';
  signatureProp: string;
}

export interface CharacterCastSpec {
  id: string;
  displayName: string;
  age: number;
  heightHeads: number;
  headWidthMeters: number;
  inkHex: string;
  faceWhiteHex: string;
  dressRule: EraDressRule;
  defaultExpression: HistoricalExpression;
  contactShadowOpacity: number;
  rimLightRatio: number;
  iqEyeGlowHex?: string;
}

export const EP01_CAST: Record<string, CharacterCastSpec> = {
  protagonist: {
    id: 'protagonist',
    displayName: 'You (19-Year-Old Steerage)',
    age: 19,
    heightHeads: 3.45,
    headWidthMeters: 0.44,
    inkHex: '#321D26',
    faceWhiteHex: '#F9F5F0',
    dressRule: {
      socialClass: 'steerage_1912',
      fabricTexture: 'coarse_herringbone_wool',
      primaryHex: '#3A3F47',
      secondaryHex: '#4E3B2C',
      trimHex: '#E5DEC9',
      footwearStyle: 'muddy_lace_boots',
      hatType: 'none',
      signatureProp: 'notched_crooked_brass_coin',
    },
    defaultExpression: 'neutral_alert',
    contactShadowOpacity: 0.52,
    rimLightRatio: 0.15,
    iqEyeGlowHex: '#00E5FF',
  },
  tommy: {
    id: 'tommy',
    displayName: 'Tommy (8-Year-Old Steerage)',
    age: 8,
    heightHeads: 3.1,
    headWidthMeters: 0.39,
    inkHex: '#321D26',
    faceWhiteHex: '#FAF6F2',
    dressRule: {
      socialClass: 'child_immigrant_1912',
      fabricTexture: 'chunky_handknit_wool',
      primaryHex: '#2B3E55',
      secondaryHex: '#5C4938',
      trimHex: '#8C7A6B',
      footwearStyle: 'scuffed_child_boots',
      hatType: 'tweed_flat_cap',
      signatureProp: 'carved_wooden_toy_boat',
    },
    defaultExpression: 'cold_shiver',
    contactShadowOpacity: 0.48,
    rimLightRatio: 0.15,
  },
  miller: {
    id: 'miller',
    displayName: 'Steward Miller',
    age: 38,
    heightHeads: 3.6,
    headWidthMeters: 0.46,
    inkHex: '#321D26',
    faceWhiteHex: '#F4ECE4',
    dressRule: {
      socialClass: 'white_star_steward',
      fabricTexture: 'brushed_navy_serge',
      primaryHex: '#182638',
      secondaryHex: '#121B28',
      trimHex: '#D1D5DB',
      footwearStyle: 'bulging_steward_boot',
      hatType: 'none',
      signatureProp: 'iron_passkey_ring',
    },
    defaultExpression: 'gruff_glare',
    contactShadowOpacity: 0.55,
    rimLightRatio: 0.15,
  },
  captainSmith: {
    id: 'captainSmith',
    displayName: 'Captain Edward Smith',
    age: 62,
    heightHeads: 3.5,
    headWidthMeters: 0.45,
    inkHex: '#321D26',
    faceWhiteHex: '#F7F2EC',
    dressRule: {
      socialClass: 'naval_officer_1912',
      fabricTexture: 'gold_braid_greatcoat',
      primaryHex: '#101D2E',
      secondaryHex: '#101D2E',
      trimHex: '#D4AF37',
      footwearStyle: 'polished_officer_boots',
      hatType: 'white_star_officer_cap',
      signatureProp: 'brass_engine_telegraph',
    },
    defaultExpression: 'weary_pride',
    contactShadowOpacity: 0.52,
    rimLightRatio: 0.15,
  },
  murdoch: {
    id: 'murdoch',
    displayName: 'First Officer William Murdoch',
    age: 39,
    heightHeads: 3.5,
    headWidthMeters: 0.44,
    inkHex: '#321D26',
    faceWhiteHex: '#F7F2EC',
    dressRule: {
      socialClass: 'naval_officer_1912',
      fabricTexture: 'gold_braid_greatcoat',
      primaryHex: '#132236',
      secondaryHex: '#132236',
      trimHex: '#D4AF37',
      footwearStyle: 'polished_officer_boots',
      hatType: 'white_star_officer_cap',
      signatureProp: 'navigation_chart_dividers',
    },
    defaultExpression: 'alert_shock',
    contactShadowOpacity: 0.52,
    rimLightRatio: 0.15,
  },
  lightoller: {
    id: 'lightoller',
    displayName: 'Second Officer Charles Lightoller',
    age: 38,
    heightHeads: 3.48,
    headWidthMeters: 0.44,
    inkHex: '#321D26',
    faceWhiteHex: '#F7F2EC',
    dressRule: {
      socialClass: 'naval_officer_1912',
      fabricTexture: 'gold_braid_greatcoat',
      primaryHex: '#132236',
      secondaryHex: '#132236',
      trimHex: '#D4AF37',
      footwearStyle: 'polished_officer_boots',
      hatType: 'white_star_officer_cap',
      signatureProp: 'officer_revolver',
    },
    defaultExpression: 'arrogant_sneer',
    contactShadowOpacity: 0.52,
    rimLightRatio: 0.15,
  },
  millionaire: {
    id: 'millionaire',
    displayName: 'First-Class Millionaire',
    age: 48,
    heightHeads: 3.55,
    headWidthMeters: 0.47,
    inkHex: '#321D26',
    faceWhiteHex: '#F6E6E0',
    dressRule: {
      socialClass: 'edwardian_first_class',
      fabricTexture: 'beaver_fur_broadcloth',
      primaryHex: '#141418',
      secondaryHex: '#5C3A21',
      trimHex: '#F8FAFC',
      footwearStyle: 'patent_dress_shoes',
      hatType: 'silk_top_hat',
      signatureProp: 'gold_pocket_watch',
    },
    defaultExpression: 'caught_panic',
    contactShadowOpacity: 0.55,
    rimLightRatio: 0.15,
  },
};

export function resolveExpressionAtFrame(
  keyframes: Array<{ frame: number; expr: HistoricalExpression }>,
  currentFrame: number
): HistoricalExpression {
  const f = Math.floor(currentFrame);
  let active: HistoricalExpression = keyframes[0]?.expr ?? 'neutral_alert';
  for (let i = 0; i < keyframes.length; i++) {
    if (f >= Math.floor(keyframes[i].frame)) {
      active = keyframes[i].expr;
    } else {
      break;
    }
  }
  return active;
}
