/**
 * Incidence Rate Calculator (cumulative incidence for a period).
 *
 * ratePerK = (newCases / populationAtRisk) × K
 * This is cumulative incidence over the observation period, not person-time
 * incidence density (cases / person-time).
 *
 * Fixture: 10 / 10_000 × 100_000 = 100.
 */

import type { IncidenceRateInput, IncidenceRateResult, ScaleK } from './types';

export const SOURCE_NOTE =
  'Cumulative incidence = new cases / population at risk over a period, often scaled per K people. Distinct from person-time incidence density.';

export const DISCLAIMER =
  'Educational epidemiology arithmetic — not a clinical diagnosis or individual risk prediction.';

export const SCALE_OPTIONS: { value: ScaleK; label: string; k: number }[] = [
  { value: '100', label: '100 people', k: 100 },
  { value: '1000', label: '1,000 people', k: 1_000 },
  { value: '10000', label: '10,000 people', k: 10_000 },
  { value: '100000', label: '100,000 people', k: 100_000 },
  { value: '1000000', label: '1,000,000 people', k: 1_000_000 },
];

export function scaleValue(scale: ScaleK): number {
  return SCALE_OPTIONS.find((o) => o.value === scale)?.k ?? 100_000;
}

export function calculateIncidenceRate(
  input: IncidenceRateInput,
  parsed: {
    cases: number;
    population: number;
    targetPopulation: number | null;
  },
): IncidenceRateResult {
  if (parsed.population === 0) {
    return {
      ratePerK: null,
      expectedCases: null,
      unavailableReason:
        'Incidence rate is undefined when the population at risk is zero.',
      disclaimer: DISCLAIMER,
      sourceNote: SOURCE_NOTE,
    };
  }

  const k = scaleValue(input.scaleK);
  const ratePerK = (parsed.cases / parsed.population) * k;
  let expectedCases: number | null = null;
  if (
    input.differentPopulation &&
    parsed.targetPopulation != null &&
    parsed.targetPopulation >= 0
  ) {
    expectedCases = (parsed.cases / parsed.population) * parsed.targetPopulation;
  }

  return {
    ratePerK: Math.round(ratePerK * 1000) / 1000,
    expectedCases:
      expectedCases != null ? Math.round(expectedCases * 1000) / 1000 : null,
    unavailableReason: null,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
