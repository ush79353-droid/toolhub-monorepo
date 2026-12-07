/**
 * Villalobos HHHHHMM Quality of Life Scale for cats (Omni).
 * Seven domains scored 1–10; total 7–70.
 * Bands: ≤35 unacceptable; 36–69 acceptable; 70 excellent.
 * Source: https://www.omnicalculator.com/biology/cat-quality-of-life
 * Alice E. Villalobos QoL Scale — educational; not a veterinary decision.
 */

import { QOL_DOMAINS } from './domains';
import type {
  CatQualityOfLifeInput,
  CatQualityOfLifeResult,
  QolBand,
} from './types';

export const SOURCE_NOTE =
  'Villalobos HHHHHMM Scale via Omni Cat Quality of Life Calculator.';

export const DISCLAIMER =
  'Educational screening only — must not replace a veterinarian\'s professional recommendation about hospice or end-of-life care.';

export function sumQolScores(input: CatQualityOfLifeInput): number {
  return QOL_DOMAINS.reduce((sum, d) => sum + input[d.id], 0);
}

export function classifyQolTotal(total: number): {
  band: QolBand;
  label: string;
  interpretation: string;
} {
  if (total <= 35) {
    return {
      band: 'unacceptable',
      label: 'Not an acceptable life quality',
      interpretation:
        'Score suggests quality of life may not be acceptable to continue hospice without urgent veterinary guidance.',
    };
  }
  if (total < 70) {
    return {
      band: 'acceptable',
      label: 'Acceptable life quality',
      interpretation:
        'Score suggests acceptable quality of life to discuss continuing hospice care with your veterinarian.',
    };
  }
  return {
    band: 'excellent',
    label: 'Excellent (purrfect) result',
    interpretation:
      'Score of 70 is an excellent result on this scale — still confirm comfort plans with your veterinarian.',
  };
}

export function calculateCatQualityOfLife(
  input: CatQualityOfLifeInput,
): CatQualityOfLifeResult {
  const total = sumQolScores(input);
  if (total < 7 || total > 70) {
    throw new Error('Each domain must be scored 1–10.');
  }
  const { band, label, interpretation } = classifyQolTotal(total);
  return {
    total,
    band,
    bandLabel: label,
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
