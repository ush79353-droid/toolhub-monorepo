export type MrrOperation =
  | 'turning'
  | 'drilling'
  | 'milling'
  | 'grinding'
  | 'grooving';

export type MrrOutputUnit = 'mm3_s' | 'mm3_min';

export interface MaterialRemovalRateInput {
  operation: MrrOperation;
  outputUnit: MrrOutputUnit;
  /** Shared / mode-specific string fields */
  dp: string;
  fr: string;
  vc: string;
  dr: string;
  vf: string;
  w: string;
  d: string;
  dc: string;
  v: string;
}

export interface MaterialRemovalRateResult {
  mrrMm3PerMin: number;
  mrrDisplay: number;
  unitLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type MaterialRemovalRateFieldErrors = Partial<
  Record<keyof MaterialRemovalRateInput | 'form', string>
>;

export function createDefaultInput(): MaterialRemovalRateInput {
  return {
    operation: 'turning',
    outputUnit: 'mm3_s',
    dp: '',
    fr: '',
    vc: '',
    dr: '',
    vf: '',
    w: '',
    d: '',
    dc: '',
    v: '',
  };
}

export function createEmptyInput(): MaterialRemovalRateInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: MaterialRemovalRateInput,
  b: MaterialRemovalRateInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
