/**
 * Historical educational mask vs no-mask community model (2020-era Omni-aligned).
 *
 * Effective reproduction (symmetric source-control + wearer protection):
 *   Re = R0 × (1 − p × ε)²   when the index case wears a mask of efficacy ε
 *   Re = R0 × (1 − p × ε)    when the index case does not wear a mask
 *     (others' masks still reduce inbound risk; outbound unprotected)
 *
 * Cumulative secondary infections over `days` with serial interval T days:
 *   I(R) = R × (R^(days/T) − 1) / (R − 1)   (R ≠ 1);  I(1) = days/T
 * Fixture: R0=2.5, days=14, T=5 → I ≈ 20.01 → rounds to 20.
 * With p=1, ε=0.8: Re = 2.5×0.2² = 0.1.
 *
 * Lives saved uses a historical educational CFR of 5% (20 × 0.05 → 1),
 * matching the original tool's 2020 presentation — not a current IFR estimate.
 *
 * Zero adoption or zero efficacy → identical with/without curves.
 *
 * Model is illustrative community prevention comparison, not observed outcomes.
 * Howard et al. / Eikenberry-style (1−pε)² reduction; Konda et al. fabric ε.
 */

import type { MaskVsNoMaskResult } from './types';

export const SERIAL_INTERVAL_DAYS = 5;
export const HORIZON_DAYS = 14;
/** Historical educational case-fatality factor used by the 2020 reference UI. */
export const EDUCATIONAL_CFR = 0.05;

export const SOURCE_NOTE =
  'Educational 2020-era model: Re = R0·(1−p·ε)² (mask worn) or R0·(1−p·ε) (not worn). Cumulative secondary infections over 14 d with 5 d serial interval. Fabric ε from Konda et al. ACS Nano 2020. Distinguishes modeled scenarios from observed outcomes.';

export const DISCLAIMER =
  'Historical educational illustration of community mask scenarios. Not a forecast of observed infections or deaths. Quarantine, vaccination, variants, and behavior are omitted.';

export function cumulativeSecondary(
  R: number,
  days = HORIZON_DAYS,
  serial = SERIAL_INTERVAL_DAYS,
): number {
  if (!Number.isFinite(R) || R < 0) return 0;
  const n = days / serial;
  if (Math.abs(R - 1) < 1e-12) return n;
  return (R * (Math.pow(R, n) - 1)) / (R - 1);
}

export function effectiveR(
  r0: number,
  adoptionFraction: number,
  filtrationFraction: number,
  wearsMask: boolean,
): number {
  const p = Math.min(1, Math.max(0, adoptionFraction));
  const e = Math.min(1, Math.max(0, filtrationFraction));
  if (wearsMask) {
    const factor = 1 - p * e;
    return r0 * factor * factor;
  }
  return r0 * (1 - p * e);
}

export function calculateMaskVsNoMask(params: {
  wearsMask: boolean;
  filtrationFraction: number;
  r0: number;
  adoptionFraction: number;
}): MaskVsNoMaskResult {
  const { wearsMask, filtrationFraction, r0, adoptionFraction } = params;
  const re = effectiveR(r0, adoptionFraction, filtrationFraction, wearsMask);
  const peopleWithoutMask = cumulativeSecondary(r0);
  const peopleWithMask = cumulativeSecondary(re);
  const peopleProtected = Math.max(0, peopleWithoutMask - peopleWithMask);
  const livesSaved = peopleProtected * EDUCATIONAL_CFR;

  const points = [];
  for (let day = 0; day <= HORIZON_DAYS; day += 1) {
    points.push({
      day,
      withoutMask: cumulativeSecondary(r0, day),
      withMask: cumulativeSecondary(re, day),
    });
  }

  return {
    filtrationFraction,
    r0,
    adoptionFraction,
    re,
    peopleWithoutMask,
    peopleWithMask,
    peopleProtected,
    livesSaved,
    points,
    wearsMask,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
