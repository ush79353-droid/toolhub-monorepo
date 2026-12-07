/**
 * PCR annealing temperature (Rychlik et al. / Omni).
 * Ta* = 0.3·Tm_primer + 0.7·Tm_target − 14.9  (°C only)
 * Source: https://www.omnicalculator.com/biology/annealing-temperature
 * Rychlik W., Spencer W. J., Rhoads R. E. Nucleic Acids Res 18(21):6409–6412; 1990
 */

import type { AnnealingTemperatureResult } from './types';

export const SOURCE_NOTE =
  'Rychlik/Omni: Ta* = 0.3·Tmᵖ + 0.7·Tmᵗ − 14.9 (°C). Use least-stable primer Tm.';

export const DISCLAIMER =
  'Estimate depends on primer/target Tm methods and reaction chemistry. Optimize empirically.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateAnnealingTemperature(input: {
  primerTmC: number;
  targetTmC: number;
}): AnnealingTemperatureResult {
  const { primerTmC, targetTmC } = input;
  if (!Number.isFinite(primerTmC) || !Number.isFinite(targetTmC)) {
    throw new Error('Melting temperatures must be finite numbers.');
  }
  if (primerTmC <= 0 || targetTmC <= 0) {
    throw new Error('Melting temperatures must be positive °C values.');
  }
  if (primerTmC >= targetTmC) {
    // Soft guidance only — still compute (primers can approach target Tm).
  }

  const annealingTemperatureC = 0.3 * primerTmC + 0.7 * targetTmC - 14.9;
  if (!Number.isFinite(annealingTemperatureC)) {
    throw new Error('Could not compute a finite annealing temperature.');
  }

  return {
    annealingTemperatureC: round(annealingTemperatureC, 4),
    interpretation: `Ta* ≈ ${round(annealingTemperatureC, 2)} °C from primer Tm ${primerTmC} °C and target Tm ${targetTmC} °C.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
