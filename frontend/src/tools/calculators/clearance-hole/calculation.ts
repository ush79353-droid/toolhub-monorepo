/**
 * Clearance hole sizing.
 *
 * Preferred path for standard metric sizes: ASME B18.2.8 recommended drill
 * sizes for Close / Normal / Loose fit (Omni chart excerpt).
 *
 * Custom diameter path (Omni article formula):
 *   CH = (DF + DH) / 2
 *
 * Fixture: M3 Normal → 3.4 mm (ASME). M8 with 13 mm head → 10.5 mm (formula).
 *
 * Sources:
 * - https://www.omnicalculator.com/construction/clearance-hole
 * - ASME B18.2.8 clearance hole chart (via Omni)
 */

import type {
  ClearanceHoleResult,
  FitClass,
  MetricScrewSize,
} from './types';

export const SOURCE_NOTE =
  'Standard metric sizes use ASME B18.2.8 recommended drill sizes (Omni chart). Custom sizes use Omni CH = (fastener + head) / 2.';

export const DISCLAIMER =
  'Educational estimate. Omni notes the average formula often trends toward a loose fit. Confirm drill size against ASME B18.2.8 for production work.';

/** Recommended drill size in mm [close, normal, loose]. */
export const ASME_METRIC_DRILL_MM: Record<
  Exclude<MetricScrewSize, 'custom'>,
  readonly [number, number, number]
> = {
  'M1.6': [1.7, 1.8, 2],
  M2: [2.2, 2.4, 2.6],
  'M2.5': [2.7, 2.9, 3.1],
  M3: [3.2, 3.4, 3.6],
  M4: [4.3, 4.5, 4.8],
  M5: [5.3, 5.5, 5.8],
  M6: [6.4, 6.6, 7],
  M8: [8.4, 9, 10],
  M10: [10.5, 11, 12],
};

export const METRIC_NOMINAL_MM: Record<
  Exclude<MetricScrewSize, 'custom'>,
  number
> = {
  'M1.6': 1.6,
  M2: 2,
  'M2.5': 2.5,
  M3: 3,
  M4: 4,
  M5: 5,
  M6: 6,
  M8: 8,
  M10: 10,
};

function fitIndex(fit: FitClass): 0 | 1 | 2 {
  if (fit === 'close') return 0;
  if (fit === 'normal') return 1;
  return 2;
}

export function averageClearanceMm(
  fastenerMm: number,
  headMm: number,
): number {
  if (!(fastenerMm > 0) || !(headMm > 0)) {
    throw new Error('Fastener and head diameters must be positive');
  }
  return (fastenerMm + headMm) / 2;
}

export function calculateClearanceHole(input: {
  screwSize: MetricScrewSize;
  customDiameterMm: number | null;
  headDiameterMm: number;
  fitClass: FitClass;
}): ClearanceHoleResult {
  if (!(input.headDiameterMm > 0)) {
    throw new Error('Head diameter must be positive');
  }

  if (input.screwSize !== 'custom') {
    const fastenerMm = METRIC_NOMINAL_MM[input.screwSize];
    const clearanceMm =
      ASME_METRIC_DRILL_MM[input.screwSize][fitIndex(input.fitClass)];
    return {
      clearanceMm,
      method: 'asme-chart',
      fitClass: input.fitClass,
      fastenerMm,
      headMm: input.headDiameterMm,
      interpretation: `${input.screwSize} ${input.fitClass} fit → Dh = ${clearanceMm} mm (ASME B18.2.8 recommended drill). Head diameter is recorded for takeoff; chart size does not use head.`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (
    input.customDiameterMm === null ||
    !(input.customDiameterMm > 0)
  ) {
    throw new Error('Enter a positive fastener diameter');
  }
  const clearanceMm =
    Math.round(
      averageClearanceMm(input.customDiameterMm, input.headDiameterMm) * 10,
    ) / 10;
  return {
    clearanceMm,
    method: 'average-formula',
    fitClass: input.fitClass,
    fastenerMm: input.customDiameterMm,
    headMm: input.headDiameterMm,
    interpretation: `Dh = (${input.customDiameterMm} + ${input.headDiameterMm}) / 2 = ${clearanceMm} mm (Omni average formula; often near a loose fit).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
