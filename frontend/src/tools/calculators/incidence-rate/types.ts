/** Cumulative incidence over a period, scaled per K people. */

export type ScaleK = '100' | '1000' | '10000' | '100000' | '1000000';

export interface IncidenceRateInput {
  casesRaw: string;
  populationRaw: string;
  scaleK: ScaleK;
  /** Secondary mode: estimate expected cases in another population. */
  differentPopulation: boolean;
  targetPopulationRaw: string;
}

export interface IncidenceRateResult {
  ratePerK: number | null;
  expectedCases: number | null;
  unavailableReason: string | null;
  disclaimer: string;
  sourceNote: string;
}

export type IncidenceRateFieldErrors = {
  casesRaw?: string;
  populationRaw?: string;
  targetPopulationRaw?: string;
};

export function createDefaultInput(): IncidenceRateInput {
  return {
    casesRaw: '10',
    populationRaw: '10000',
    scaleK: '100000',
    differentPopulation: false,
    targetPopulationRaw: '',
  };
}

export function createEmptyInput(): IncidenceRateInput {
  return {
    casesRaw: '',
    populationRaw: '',
    scaleK: '100000',
    differentPopulation: false,
    targetPopulationRaw: '',
  };
}

export function inputsEqual(
  a: IncidenceRateInput,
  b: IncidenceRateInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
