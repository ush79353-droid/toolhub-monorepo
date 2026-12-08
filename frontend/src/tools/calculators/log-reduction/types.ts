export interface LogReductionInput {
  initialMantissa: string;
  initialExponent: string;
  finalMantissa: string;
  finalExponent: string;
}

export interface LogReductionResult {
  initialCfu: number;
  finalCfu: number;
  logReduction: number;
  percentageReduction: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LogReductionFieldErrors = Partial<
  Record<keyof LogReductionInput | 'form', string>
>;

/** Prompt/screenshot defaults: ×10⁷ initial, ×10⁵ final (mantissa 1). */
export function createDefaultInput(): LogReductionInput {
  return {
    initialMantissa: '1',
    initialExponent: '7',
    finalMantissa: '1',
    finalExponent: '5',
  };
}

export function createEmptyInput(): LogReductionInput {
  return {
    initialMantissa: '',
    initialExponent: '7',
    finalMantissa: '',
    finalExponent: '5',
  };
}
