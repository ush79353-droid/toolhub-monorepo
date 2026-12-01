/**
 * Mortality rate educational formulas.
 *
 * Crude/specific: (deaths / population) × K
 * Infant: (deaths under age 1 / live births) × 1,000
 * Maternal: (maternal deaths / live births) × 100,000
 * Proportionate: (cause-specific deaths / all deaths) × 100%
 *
 * Zero denominator → undefined (not 0).
 */

import type { MortalityMode, MortalityRateResult, ScaleK } from './types';

export const DISCLAIMER =
  'Educational epidemiology arithmetic. Definitions and vital-registration rules vary by jurisdiction.';

export const SCALE_OPTIONS: { value: ScaleK; label: string; k: number }[] = [
  { value: '100', label: '× 10² (per 100)', k: 100 },
  { value: '1000', label: '× 10³ (per 1,000)', k: 1_000 },
  { value: '10000', label: '× 10⁴ (per 10,000)', k: 10_000 },
  { value: '100000', label: '× 10⁵ (per 100,000)', k: 100_000 },
  { value: '1000000', label: '× 10⁶ (per 1,000,000)', k: 1_000_000 },
];

export function scaleValue(scale: ScaleK): number {
  return SCALE_OPTIONS.find((o) => o.value === scale)?.k ?? 100_000;
}

export function modeLabels(mode: MortalityMode): {
  numerator: string;
  denominator: string;
} {
  switch (mode) {
    case 'infant':
      return {
        numerator: 'Infant deaths (before age 1)',
        denominator: 'Live births',
      };
    case 'maternal':
      return {
        numerator: 'Maternal deaths',
        denominator: 'Live births',
      };
    case 'proportionate':
      return {
        numerator: 'Cause-specific deaths',
        denominator: 'All deaths',
      };
    default:
      return {
        numerator: 'Deaths',
        denominator: 'Population size',
      };
  }
}

export function calculateMortalityRate(params: {
  mode: MortalityMode;
  numerator: number;
  denominator: number;
  scaleK: ScaleK;
}): MortalityRateResult {
  const { mode, numerator, denominator, scaleK } = params;
  if (denominator === 0) {
    return {
      mode,
      value: null,
      unitLabel: '',
      unavailableReason: 'Rate is undefined when the denominator is zero.',
      formulaNote: '',
      disclaimer: DISCLAIMER,
    };
  }

  if (mode === 'crude') {
    const k = scaleValue(scaleK);
    return {
      mode,
      value: Math.round((numerator / denominator) * k * 1000) / 1000,
      unitLabel: `per ${k.toLocaleString('en-US')} population`,
      unavailableReason: null,
      formulaNote: `(deaths / population) × ${k.toLocaleString('en-US')}`,
      disclaimer: DISCLAIMER,
    };
  }

  if (mode === 'infant') {
    return {
      mode,
      value: Math.round((numerator / denominator) * 1000 * 1000) / 1000,
      unitLabel: 'per 1,000 live births',
      unavailableReason: null,
      formulaNote: '(infant deaths / live births) × 1,000',
      disclaimer: DISCLAIMER,
    };
  }

  if (mode === 'maternal') {
    return {
      mode,
      value: Math.round((numerator / denominator) * 100_000 * 1000) / 1000,
      unitLabel: 'per 100,000 live births',
      unavailableReason: null,
      formulaNote: '(maternal deaths / live births) × 100,000',
      disclaimer: DISCLAIMER,
    };
  }

  return {
    mode,
    value: Math.round((numerator / denominator) * 100 * 1000) / 1000,
    unitLabel: '% of all deaths',
    unavailableReason: null,
    formulaNote: '(cause-specific deaths / all deaths) × 100%',
    disclaimer: DISCLAIMER,
  };
}
