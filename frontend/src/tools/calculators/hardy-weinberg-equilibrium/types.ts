export type HweMode = 'genotypes' | 'carrier';
export type AlleleCount = 2 | 3 | 4 | 5;

export interface HardyWeinbergInput {
  mode: HweMode;
  alleleCount: AlleleCount;
  p: string;
  q: string;
  r: string;
  s: string;
  t: string;
  /** Disease occurrence as N in “1 in N” (Omni q_risk). */
  diseaseOneInN: string;
}

export interface GenotypeFreq {
  label: string;
  frequency: number;
}

export interface HardyWeinbergResult {
  mode: HweMode;
  genotypes: GenotypeFreq[];
  carrierFrequency: number | null;
  carrierPercent: number | null;
  carrierOneIn: number | null;
  diseaseFrequency: number | null;
  alleleQ: number | null;
  alleleP: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type HardyWeinbergFieldErrors = Partial<
  Record<'form' | 'p' | 'q' | 'r' | 's' | 't' | 'diseaseOneInN', string>
>;

export function createDefaultInput(): HardyWeinbergInput {
  return {
    mode: 'genotypes',
    alleleCount: 2,
    p: '0.6',
    q: '0.4',
    r: '',
    s: '',
    t: '',
    diseaseOneInN: '10000',
  };
}

export function createEmptyInput(): HardyWeinbergInput {
  return {
    mode: 'genotypes',
    alleleCount: 2,
    p: '',
    q: '',
    r: '',
    s: '',
    t: '',
    diseaseOneInN: '',
  };
}
