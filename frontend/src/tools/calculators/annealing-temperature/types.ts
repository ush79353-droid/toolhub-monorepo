export interface AnnealingTemperatureInput {
  primerTmC: string;
  targetTmC: string;
}

export interface AnnealingTemperatureResult {
  annealingTemperatureC: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AnnealingTemperatureFieldErrors = Partial<
  Record<keyof AnnealingTemperatureInput | 'form', string>
>;

export function createDefaultInput(): AnnealingTemperatureInput {
  return { primerTmC: '', targetTmC: '' };
}

export function createEmptyInput(): AnnealingTemperatureInput {
  return createDefaultInput();
}
