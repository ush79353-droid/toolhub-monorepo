export type DnaCopyBaseWeight = 'dsdna' | 'ssdna' | 'ssrna';

/** Average Da per base / base pair (Omni). */
export const BASE_WEIGHTS: Record<DnaCopyBaseWeight, number> = {
  dsdna: 660,
  ssdna: 330,
  ssrna: 340,
};

export const BASE_WEIGHT_LABELS: Record<DnaCopyBaseWeight, string> = {
  dsdna: 'dsDNA (660 Da)',
  ssdna: 'ssDNA (330 Da)',
  ssrna: 'ssRNA (340 Da)',
};

export interface DnaCopyNumberInput {
  concentrationNgPerUl: string;
  templateLengthBp: string;
  baseWeight: DnaCopyBaseWeight;
  /** Display divisor 10^n for copies/µL (default 7). */
  resultExponent: string;
  showPcr: boolean;
  pcrCycles: string;
}

export interface DnaCopyNumberResult {
  copiesPerUl: number;
  displayMantissa: number;
  resultExponent: number;
  pcrCopiesAfter: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DnaCopyNumberFieldErrors = Partial<
  Record<keyof DnaCopyNumberInput | 'form', string>
>;

export function createDefaultInput(): DnaCopyNumberInput {
  return {
    concentrationNgPerUl: '',
    templateLengthBp: '',
    baseWeight: 'dsdna',
    resultExponent: '7',
    showPcr: false,
    pcrCycles: '',
  };
}

export function createEmptyInput(): DnaCopyNumberInput {
  return createDefaultInput();
}
