/**
 * Sock Size Calculator — shoe size / foot length → sock range labels.
 * Sock labels are approximate retail ranges; brands vary.
 */

export type SockCategory = 'adult' | 'child';

export type AdultGender = 'woman' | 'man';

export type SockShoeSystem =
  | 'us'
  | 'uk'
  | 'eu'
  | 'foot-mm'
  | 'foot-cm'
  | 'foot-in';

export const CATEGORY_LABELS: Record<SockCategory, string> = {
  adult: 'Adult',
  child: 'Child',
};

export const GENDER_LABELS: Record<AdultGender, string> = {
  woman: 'Woman',
  man: 'Man',
};

export const SHOE_SYSTEM_LABELS: Record<SockShoeSystem, string> = {
  us: 'US shoe size',
  uk: 'UK shoe size',
  eu: 'EU shoe size',
  'foot-mm': 'Foot length (mm)',
  'foot-cm': 'Foot length (cm)',
  'foot-in': 'Foot length (in)',
};

export interface SockRangeEntry {
  /** Retail sock size label, e.g. 9–11 */
  sockLabel: string;
  /** General letter size when applicable */
  generalSize: string;
  usShoeMin: number;
  usShoeMax: number;
  ukMin: number;
  ukMax: number;
  euMin: number;
  euMax: number;
  footMinMm: number;
  footMaxMm: number;
  /** Child band label when relevant */
  band?: string;
}

export interface SockSizeInput {
  category: SockCategory;
  adultGender: AdultGender;
  sourceSystem: SockShoeSystem;
  sourceValue: string;
}

export interface SockSizeResult {
  category: SockCategory;
  adultGender: AdultGender | null;
  sourceSystem: SockShoeSystem;
  sourceValue: string;
  recommendedSock: string;
  generalSize: string;
  footLengthMm: number;
  footMinMm: number;
  footMaxMm: number;
  usShoe: number | null;
  ukShoe: number | null;
  euShoe: number | null;
  usShoeRange: string;
  ukShoeRange: string;
  euShoeRange: string;
  band: string | null;
  approximate: boolean;
  chartSource: string;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type SockSizeFieldErrors = {
  sourceValue?: string;
  form?: string;
};

export function createEmptyInput(): SockSizeInput {
  return {
    category: 'adult',
    adultGender: 'woman',
    sourceSystem: 'us',
    sourceValue: '8',
  };
}

export function createBlankInput(): SockSizeInput {
  return {
    ...createEmptyInput(),
    sourceValue: '',
  };
}
