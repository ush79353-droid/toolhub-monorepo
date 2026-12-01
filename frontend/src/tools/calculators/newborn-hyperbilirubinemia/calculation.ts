/**
 * Historical AAP 2004 hyperbilirubinemia phototherapy / exchange thresholds
 * (Pediatrics 2004;114:297–316, Figs 3–4). NOT the AAP 2022 revision.
 *
 * Numeric knots: open Biligram digitization (GPL-3) of those figures
 * (12-hour spacing, mg/dL). Linear interpolation between knots.
 * Omni screenshot fixtures at 45 h for ≥38 wk + well (lower risk)
 * show ~14.61 / ~21.66; Biligram interpolation yields ~14.78 / ~21.78
 * (same edition; digitizations differ by <0.2 mg/dL).
 *
 * Risk tiers (AAP 2004):
 *   lower: ≥38 wk and well
 *   medium: ≥38 wk + risk factors OR 35–37 6/7 wk and well
 *   higher: 35–37 6/7 wk + risk factors
 */

import type {
  GestationBand,
  RiskPresence,
  RiskTier,
  ThresholdPoint,
} from './types';

export const EDITION_NOTE =
  'Historical AAP 2004 Figs 3–4 (Pediatrics 2004;114:297). Digitized knots from Biligram (GPL-3). Not AAP 2022 — editions must not be mixed.';

export const DISCLAIMER =
  'Educational historical threshold lookup only. Curves are approximations. Clinical judgment and current local guidelines apply; not a treatment order.';

export const MIN_AGE_HOURS = 0;
export const MAX_AGE_HOURS = 168;

/** Hours at Biligram knots (interval 12; plateau extended to 168 h). */
export const KNOT_HOURS = [
  0, 12, 24, 36, 48, 60, 72, 84, 96, 108, 120, 132, 144, 156, 168,
] as const;

/** Phototherapy mg/dL: [lower, medium, higher] per knot. */
export const PHOTO_KNOTS: readonly (readonly [number, number, number])[] = [
  [6.7, 5.0, 3.8],
  [9.0, 7.6, 6.0],
  [11.5, 9.8, 7.8],
  [13.5, 11.7, 9.5],
  [15.2, 13.1, 11.1],
  [16.4, 14.5, 12.4],
  [17.6, 15.4, 13.4],
  [18.8, 16.4, 14.0],
  [19.8, 17.2, 14.5],
  [20.3, 18.0, 14.9],
  [21.0, 18.0, 15.0],
  [21.0, 18.0, 15.0],
  [21.0, 18.0, 15.0],
  [21.0, 18.0, 15.0],
  [21.0, 18.0, 15.0],
];

/** Exchange transfusion mg/dL: [lower, medium, higher] per knot. */
export const EXCHANGE_KNOTS: readonly (readonly [number, number, number])[] = [
  [16.0, 13.8, 12.0],
  [17.7, 15.1, 13.5],
  [19.0, 16.5, 15.0],
  [20.8, 17.9, 16.0],
  [22.1, 19.1, 17.1],
  [23.0, 20.1, 18.0],
  [23.9, 21.2, 18.5],
  [24.4, 22.0, 18.8],
  [24.9, 22.4, 19.0],
  [24.9, 22.4, 19.0],
  [24.9, 22.4, 19.0],
  [24.9, 22.4, 19.0],
  [24.9, 22.4, 19.0],
  [24.9, 22.4, 19.0],
  [24.9, 22.4, 19.0],
];

const TIER_INDEX: Record<RiskTier, 0 | 1 | 2> = {
  lower: 0,
  medium: 1,
  higher: 2,
};

export function umolToMgDl(umol: number): number {
  return umol / 17.1;
}

export function mgDlToUmol(mg: number): number {
  return mg * 17.1;
}

export function ageToHours(age: number, unit: 'hrs' | 'days'): number {
  return unit === 'hrs' ? age : age * 24;
}

export function resolveRiskTier(
  gestation: GestationBand,
  riskFactors: RiskPresence,
): RiskTier {
  const hasRisk = riskFactors === 'present';
  if (gestation === 'fullTerm' && !hasRisk) return 'lower';
  if (gestation === 'fullTerm' && hasRisk) return 'medium';
  if (gestation === 'nearTerm' && !hasRisk) return 'medium';
  return 'higher';
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function interpolateTier(
  knots: readonly (readonly [number, number, number])[],
  ageHours: number,
): { lower: number; medium: number; higher: number } {
  if (ageHours <= KNOT_HOURS[0]) {
    const k = knots[0];
    return { lower: k[0], medium: k[1], higher: k[2] };
  }
  const last = KNOT_HOURS.length - 1;
  if (ageHours >= KNOT_HOURS[last]) {
    const k = knots[last];
    return { lower: k[0], medium: k[1], higher: k[2] };
  }
  let i = 0;
  while (i < last && KNOT_HOURS[i + 1] < ageHours) i += 1;
  const h0 = KNOT_HOURS[i];
  const h1 = KNOT_HOURS[i + 1];
  const t = (ageHours - h0) / (h1 - h0);
  const a = knots[i];
  const b = knots[i + 1];
  return {
    lower: lerp(a[0], b[0], t),
    medium: lerp(a[1], b[1], t),
    higher: lerp(a[2], b[2], t),
  };
}

export function buildChartPoints(
  knots: readonly (readonly [number, number, number])[],
): ThresholdPoint[] {
  return KNOT_HOURS.map((ageHours, i) => ({
    ageHours,
    lower: knots[i][0],
    medium: knots[i][1],
    higher: knots[i][2],
  }));
}

export function calculateNewbornBili(params: {
  ageHours: number;
  gestation: GestationBand;
  riskFactors: RiskPresence;
  tsbMgDl: number | null;
}):
  | { ok: true; result: import('./types').NewbornBiliResult }
  | { ok: false; reason: string } {
  if (params.ageHours < MIN_AGE_HOURS || params.ageHours > MAX_AGE_HOURS) {
    return {
      ok: false,
      reason: `Age must be between ${MIN_AGE_HOURS} and ${MAX_AGE_HOURS} hours for this historical AAP 2004 table.`,
    };
  }

  const riskTier = resolveRiskTier(params.gestation, params.riskFactors);
  const photo = interpolateTier(PHOTO_KNOTS, params.ageHours);
  const exch = interpolateTier(EXCHANGE_KNOTS, params.ageHours);
  const idx = TIER_INDEX[riskTier];
  const phototherapyMgDl =
    Math.round([photo.lower, photo.medium, photo.higher][idx] * 100) / 100;
  const exchangeMgDl =
    Math.round([exch.lower, exch.medium, exch.higher][idx] * 100) / 100;

  let photoComparison: string | null = null;
  let exchangeComparison: string | null = null;
  if (params.tsbMgDl != null) {
    photoComparison =
      params.tsbMgDl >= phototherapyMgDl
        ? 'TSB at/above phototherapy threshold (historical AAP 2004)'
        : 'TSB below phototherapy threshold (historical AAP 2004)';
    exchangeComparison =
      params.tsbMgDl >= exchangeMgDl
        ? 'TSB at/above exchange threshold (historical AAP 2004)'
        : 'TSB below exchange threshold (historical AAP 2004)';
  }

  return {
    ok: true,
    result: {
      ageHours: params.ageHours,
      riskTier,
      phototherapyMgDl,
      exchangeMgDl,
      tsbMgDl: params.tsbMgDl,
      photoComparison,
      exchangeComparison,
      editionNote: EDITION_NOTE,
      disclaimer: DISCLAIMER,
      chartPoints: buildChartPoints(PHOTO_KNOTS),
    },
  };
}
