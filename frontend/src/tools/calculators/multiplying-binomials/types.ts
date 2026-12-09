/**
 * Multiplying Binomials Calculator — (a₁x+b₁)(a₂x+b₂) via FOIL.
 */

export const MODEL_NOTE =
  'Enter coefficients a₁, b₁, a₂, b₂ for (a₁x + b₁)(a₂x + b₂). Results show c₁, c₂, c₃ and a FOIL walkthrough.';

export const DISCLAIMER =
  'Educational binomial-multiplication helper. Expands linear binomials in x and combines like terms; zero terms are omitted from the display.';

export interface MultiplyingBinomialsInput {
  a1: string;
  b1: string;
  a2: string;
  b2: string;
}

export interface FoilStep {
  label: 'First' | 'Outer' | 'Inner' | 'Last' | 'Combine';
  detail: string;
}

export interface MultiplyingBinomialsResult {
  a1: number;
  b1: number;
  a2: number;
  b2: number;
  c1: number;
  c2: number;
  c3: number;
  formattedC1: string;
  formattedC2: string;
  formattedC3: string;
  firstBinomial: string;
  secondBinomial: string;
  productDisplay: string;
  expandedBeforeCombine: string;
  polynomial: string;
  foilSteps: readonly FoilStep[];
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type MbFieldErrors = {
  form?: string;
  a1?: string;
  b1?: string;
  a2?: string;
  b2?: string;
};

export function createDefaultInput(): MultiplyingBinomialsInput {
  return {
    a1: '3',
    b1: '-2',
    a2: '1',
    b2: '5',
  };
}

export function createBlankInput(): MultiplyingBinomialsInput {
  return {
    a1: '',
    b1: '',
    a2: '',
    b2: '',
  };
}
