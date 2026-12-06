/** Maximum bending stress from section modulus (Omni worksheet). */

export type SectionShape = 'square' | 'rectangle' | 'circle';

export interface BendingStressInput {
  shape: SectionShape;
  side: string;
  width: string;
  height: string;
  diameter: string;
  moment: string;
  showParams: boolean;
}

export interface BendingStressResult {
  ixM4: number;
  cM: number;
  sxM3: number;
  sigmaMaxMPa: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BendingStressFieldErrors = {
  form?: string;
  side?: string;
  width?: string;
  height?: string;
  diameter?: string;
  moment?: string;
};

export function createDefaultInput(): BendingStressInput {
  return {
    shape: 'square',
    side: '',
    width: '',
    height: '',
    diameter: '',
    moment: '',
    showParams: false,
  };
}

export function createEmptyInput(): BendingStressInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: BendingStressInput,
  b: BendingStressInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
