/**
 * Cricket chirp thermometer (Omni / Dolbear’s law and species variants).
 * N = chirps per minute. Temperatures computed in °F then converted to °C.
 * Basic & field: Tf = 50 + (N − 40)/4
 * Snowy tree: Tf = 50 + (N − 92)/4.7
 * Common true katydid: Tf = 60 + (N − 19)/3
 * https://www.omnicalculator.com/biology/cricket-chirp-thermometer
 */

import type {
  ChirpInterval,
  CricketChirpThermometerResult,
  CricketFormula,
} from './types';

export const SOURCE_NOTE =
  'Omni/Dolbear: Tf=50+(N−40)/4 (basic/field); snowy tree Tf=50+(N−92)/4.7; katydid Tf=60+(N−19)/3. N=chirps/min.';

export const DISCLAIMER =
  'Educational estimate only — species, population, and conditions vary. Best roughly 55–72 °F; crickets often quiet below ~50 °F.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function tempFFromChirpsPerMin(
  formula: CricketFormula,
  chirpsPerMin: number,
): number {
  switch (formula) {
    case 'basic':
    case 'field':
      return 50 + (chirpsPerMin - 40) / 4;
    case 'snowy_tree':
      return 50 + (chirpsPerMin - 92) / 4.7;
    case 'common_true_katydid':
      return 60 + (chirpsPerMin - 19) / 3;
    default:
      throw new Error('Unknown cricket formula.');
  }
}

export function calculateCricketChirpThermometer(input: {
  formula: CricketFormula;
  chirps: number;
  intervalSec: ChirpInterval;
}): CricketChirpThermometerResult {
  const { formula, chirps, intervalSec } = input;
  if (!Number.isInteger(chirps) || chirps < 0) {
    throw new Error('Chirp count must be a non-negative integer.');
  }
  const sec = Number(intervalSec);
  if (!(sec > 0)) {
    throw new Error('Interval must be positive seconds.');
  }

  const chirpsPerMin = chirps * (60 / sec);
  const tempF = tempFFromChirpsPerMin(formula, chirpsPerMin);
  const tempC = ((tempF - 32) * 5) / 9;

  let rangeNote: string | null = null;
  if (tempF < 50) {
    rangeNote =
      'Estimated temperature is below ~50 °F — crickets often stop singing; treat as unreliable.';
  } else if (tempF < 55 || tempF > 72) {
    rangeNote =
      'Outside the ~55–72 °F band where Omni notes these equations work especially well.';
  }

  return {
    chirpsPerMin: round(chirpsPerMin, 4),
    tempF: round(tempF, 4),
    tempC: round(tempC, 4),
    rangeNote,
    interpretation: `≈ ${round(tempC, 2)} °C (${round(tempF, 2)} °F) from ${round(chirpsPerMin, 1)} chirps/min.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
