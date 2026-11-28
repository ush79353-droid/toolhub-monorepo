/**
 * Shoe Size Conversion — adult/child regional charts + foot length.
 * Charts are approximate retail equivalences; brands vary.
 */

export type ShoeCategory = 'adult' | 'child';

export type AdultShoeSystem =
  | 'us-men'
  | 'us-women'
  | 'uk'
  | 'eu'
  | 'jp-cm'
  | 'foot-mm'
  | 'foot-cm'
  | 'foot-in';

export type ChildShoeSystem =
  | 'us-child'
  | 'uk-child'
  | 'eu-child'
  | 'foot-mm'
  | 'foot-cm'
  | 'foot-in';

export type ShoeSizeSystem = AdultShoeSystem | ChildShoeSystem;

export const CATEGORY_LABELS: Record<ShoeCategory, string> = {
  adult: 'Adult',
  child: 'Child',
};

export const ADULT_SYSTEM_LABELS: Record<AdultShoeSystem, string> = {
  'us-men': 'US / CA Men',
  'us-women': 'US / CA / AU Women',
  uk: 'UK / AU Men',
  eu: 'EU',
  'jp-cm': 'JP / CM',
  'foot-mm': 'Foot length (mm)',
  'foot-cm': 'Foot length (cm)',
  'foot-in': 'Foot length (in)',
};

export const CHILD_SYSTEM_LABELS: Record<ChildShoeSystem, string> = {
  'us-child': 'US Child / Youth',
  'uk-child': 'UK Child',
  'eu-child': 'EU Child',
  'foot-mm': 'Foot length (mm)',
  'foot-cm': 'Foot length (cm)',
  'foot-in': 'Foot length (in)',
};

export interface AdultShoeEntry {
  footLengthMm: number;
  usMen: number;
  usWomen: number;
  uk: number;
  eu: number;
  jpCm: number;
}

export interface ChildShoeEntry {
  footLengthMm: number;
  band: 'infant' | 'toddler' | 'little-kid' | 'big-kid';
  usChild: number;
  ukChild: number;
  euChild: number;
}

export interface ShoeSizeInput {
  category: ShoeCategory;
  sourceSystem: ShoeSizeSystem;
  /** Raw string for the active source field. */
  sourceValue: string;
}

export interface ShoeSizeResult {
  category: ShoeCategory;
  sourceSystem: ShoeSizeSystem;
  sourceValue: string;
  footLengthMm: number;
  approximate: boolean;
  isBetweenSizes: boolean;
  betweenNote: string | null;
  adult: {
    usMen: number;
    usWomen: number;
    uk: number;
    eu: number;
    jpCm: number;
  } | null;
  child: {
    band: ChildShoeEntry['band'];
    usChild: number;
    ukChild: number;
    euChild: number;
  } | null;
  chartSource: string;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type ShoeSizeFieldErrors = {
  sourceValue?: string;
  form?: string;
};

export function createEmptyInput(): ShoeSizeInput {
  return {
    category: 'adult',
    sourceSystem: 'us-men',
    sourceValue: '9',
  };
}

export function createBlankInput(): ShoeSizeInput {
  return {
    ...createEmptyInput(),
    sourceValue: '',
  };
}

export function defaultSourceForCategory(
  category: ShoeCategory,
): ShoeSizeSystem {
  return category === 'adult' ? 'us-men' : 'us-child';
}
