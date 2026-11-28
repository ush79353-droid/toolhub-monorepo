/** Historical AAP 2004 newborn hyperbilirubinemia thresholds (not AAP 2022). */

export type GestationBand = 'nearTerm' | 'fullTerm';
export type RiskPresence = 'present' | 'absent';
export type GraphMode = 'none' | 'phototherapy' | 'exchange';
export type AgeUnit = 'hrs' | 'days';
export type BiliUnit = 'mg/dL' | 'umol/L';
export type RiskTier = 'lower' | 'medium' | 'higher';

export interface NewbornBiliInput {
  ageRaw: string;
  ageUnit: AgeUnit;
  tsbRaw: string;
  biliUnit: BiliUnit;
  gestation: GestationBand;
  riskFactors: RiskPresence;
  graphMode: GraphMode;
}

export interface ThresholdPoint {
  ageHours: number;
  lower: number;
  medium: number;
  higher: number;
}

export interface NewbornBiliResult {
  ageHours: number;
  riskTier: RiskTier;
  phototherapyMgDl: number;
  exchangeMgDl: number;
  tsbMgDl: number | null;
  photoComparison: string | null;
  exchangeComparison: string | null;
  editionNote: string;
  disclaimer: string;
  chartPoints: ThresholdPoint[];
}

export type NewbornBiliFieldErrors = {
  ageRaw?: string;
  tsbRaw?: string;
};

export function createDefaultInput(): NewbornBiliInput {
  return {
    ageRaw: '45',
    ageUnit: 'hrs',
    tsbRaw: '',
    biliUnit: 'mg/dL',
    gestation: 'fullTerm',
    riskFactors: 'absent',
    graphMode: 'none',
  };
}

export function createEmptyInput(): NewbornBiliInput {
  return {
    ageRaw: '',
    ageUnit: 'hrs',
    tsbRaw: '',
    biliUnit: 'mg/dL',
    gestation: 'fullTerm',
    riskFactors: 'absent',
    graphMode: 'none',
  };
}

export function inputsEqual(a: NewbornBiliInput, b: NewbornBiliInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
