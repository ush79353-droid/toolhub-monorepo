/**
 * Legacy educational MELD (original) and 2016 MELD-Na formulas.
 *
 * Original:
 *   MELD = 10 × [0.957×ln(Cr) + 0.378×ln(Bili) + 1.12×ln(INR)] + 6.43
 * 2016 MELD-Na:
 *   MELDNa = MELD + 1.32×(137−Na) − 0.033×MELD×(137−Na)
 *
 * Lab floors for logs: bilirubin, creatinine, INR floored at 1.0 (classic UNOS-style).
 * Creatinine capped at 4.0 mg/dL. Sodium capped to [125, 137] mmol/L for MELD-Na.
 * Scores rounded to nearest integer and clamped to [1, 40] for this educational UI.
 *
 * NOT current US OPTN MELD 3.0 allocation. For allocation decisions use current
 * OPTN/HRSA policy calculators and transplant clinicians.
 *
 * Historical 90-day mortality bands (educational lookup table from reference page):
 * ≤9: 1.9%; 10–19: 6.0%; 20–29: 19.6%; 30–39: 52.6%; ≥40: 71.3%.
 */

import type { MeldResult } from './types';

export function floorLab(value: number): number {
  return Math.max(1, value);
}

export function capCreatinine(value: number): number {
  return Math.min(4, floorLab(value));
}

export function capSodium(value: number): number {
  return Math.min(137, Math.max(125, value));
}

export function computeOriginalMeld(
  bilirubinMgDl: number,
  creatinineMgDl: number,
  inr: number,
): number {
  const bili = floorLab(bilirubinMgDl);
  const cr = capCreatinine(creatinineMgDl);
  const inrF = floorLab(inr);
  const raw =
    10 *
      (0.957 * Math.log(cr) +
        0.378 * Math.log(bili) +
        1.12 * Math.log(inrF)) +
    6.43;
  return clampScore(Math.round(raw));
}

export function computeMeldNa(originalMeld: number, sodiumMmolL: number): number {
  const na = capSodium(sodiumMmolL);
  const delta = 137 - na;
  const raw = originalMeld + 1.32 * delta - 0.033 * originalMeld * delta;
  return clampScore(Math.round(raw));
}

export function clampScore(score: number): number {
  return Math.min(40, Math.max(1, score));
}

export function mortalityForScore(score: number): number {
  if (score <= 9) return 1.9;
  if (score <= 19) return 6.0;
  if (score <= 29) return 19.6;
  if (score <= 39) return 52.6;
  return 71.3;
}

export function calculateMeld(input: {
  bilirubinMgDl: number;
  creatinineMgDl: number;
  inr: number;
  sodiumMmolL: number;
}): MeldResult | null {
  const { bilirubinMgDl, creatinineMgDl, inr, sodiumMmolL } = input;
  if (
    !(bilirubinMgDl > 0) ||
    !(creatinineMgDl > 0) ||
    !(inr > 0) ||
    !(sodiumMmolL > 0)
  ) {
    return null;
  }
  const originalScore = computeOriginalMeld(
    bilirubinMgDl,
    creatinineMgDl,
    inr,
  );
  const meldNaScore = computeMeldNa(originalScore, sodiumMmolL);
  if (!Number.isFinite(originalScore) || !Number.isFinite(meldNaScore)) {
    return null;
  }
  return {
    originalScore,
    originalMortalityPct: mortalityForScore(originalScore),
    meldNaScore,
    meldNaMortalityPct: mortalityForScore(meldNaScore),
    disclaimer:
      'Educational legacy original MELD and 2016 MELD-Na only — not current US OPTN MELD 3.0 allocation. Mortality % are historical band lookups, not individualized predictions.',
  };
}
