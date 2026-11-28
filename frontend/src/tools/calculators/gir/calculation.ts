/**
 * Glucose Infusion Rate (GIR).
 *
 * Percent w/v dextrose → 10 mg/mL per percentage point (e.g. D10 = 100 mg/mL).
 * GIR (mg/kg/min) = Σ(10 × % × mL/hr) / (60 × weight_kg)
 *
 * Fixture: D10 at 6 mL/hr, weight 2 kg → 5 mg/kg/min.
 */

import type { GirInput, GirResult } from './types';

export const SOURCE_NOTE =
  'GIR = Σ(10 × concentration_% × IV rate_mL/hr) / (60 × weight_kg), mg/kg/min. Educational neonatal/pediatric infusion aid.';

export const DISCLAIMER =
  'Educational glucose infusion rate calculator — not a prescribing order. Verify concentrations and rates with clinical protocols.';

export function calculateGir(
  weightKg: number,
  streams: { concentrationPercent: number; rateMlHr: number }[],
): GirResult {
  const numerator = streams.reduce(
    (sum, s) => sum + 10 * s.concentrationPercent * s.rateMlHr,
    0,
  );
  const girMgPerKgPerMin = numerator / (60 * weightKg);

  return {
    girMgPerKgPerMin: Math.round(girMgPerKgPerMin * 1000) / 1000,
    streamsUsed: streams.length,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

/** Active stream count for mode (single = 1, mix = up to 3 filled). */
export function activeStreamCount(input: GirInput): number {
  return input.mode === 'single' ? 1 : 3;
}
