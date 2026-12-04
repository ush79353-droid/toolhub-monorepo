/**
 * EASI — Eczema Area and Severity Index (0–72).
 *
 * Severity(region) = redness + thickness + scratching + lichenification (each 0–3)
 * Contribution = area(0–6) × severity × region multiplier
 * Age ≥8: HN 0.1, trunk 0.3, UL 0.2, LL 0.4
 * Age &lt;8: HN 0.2, trunk 0.3, UL 0.2, LL 0.3
 *
 * Educational severity index — does not diagnose eczema.
 * Sources: Hanifin/EASI literature; https://dermnetnz.org/topics/easi-score
 */

import type { EasiAgeGroup, EasiRegion, EasiResult } from './types';

export const REGIONS: readonly EasiRegion[] = [
  'headNeck',
  'trunk',
  'upperLimbs',
  'lowerLimbs',
] as const;

export const REGION_LABELS: Record<EasiRegion, string> = {
  headNeck: 'Head / neck',
  trunk: 'Trunk',
  upperLimbs: 'Upper limbs',
  lowerLimbs: 'Lower limbs',
};

export const MULTIPLIERS: Record<
  Exclude<EasiAgeGroup, ''>,
  Record<EasiRegion, number>
> = {
  over8: {
    headNeck: 0.1,
    trunk: 0.3,
    upperLimbs: 0.2,
    lowerLimbs: 0.4,
  },
  under8: {
    headNeck: 0.2,
    trunk: 0.3,
    upperLimbs: 0.2,
    lowerLimbs: 0.3,
  },
};

export const AREA_OPTIONS = [
  { value: '', label: 'Select' },
  { value: '0', label: '0 — 0%' },
  { value: '1', label: '1 — 1–9%' },
  { value: '2', label: '2 — 10–29%' },
  { value: '3', label: '3 — 30–49%' },
  { value: '4', label: '4 — 50–69%' },
  { value: '5', label: '5 — 70–89%' },
  { value: '6', label: '6 — 90–100%' },
] as const;

export const SEVERITY_OPTIONS = [
  { value: '', label: 'Select' },
  { value: '0', label: '0 — None' },
  { value: '1', label: '1 — Mild' },
  { value: '2', label: '2 — Moderate' },
  { value: '3', label: '3 — Severe' },
] as const;

export function regionContribution(
  area: number,
  severitySum: number,
  multiplier: number
): number {
  return area * severitySum * multiplier;
}

export function calculateEasi(input: {
  ageGroup: Exclude<EasiAgeGroup, ''>;
  regions: Record<
    EasiRegion,
    {
      area: number;
      redness: number;
      thickness: number;
      scratching: number;
      lichenification: number;
    }
  >;
}): EasiResult {
  const factors = MULTIPLIERS[input.ageGroup];
  const regionContributions = {} as Record<EasiRegion, number>;
  let total = 0;
  for (const region of REGIONS) {
    const r = input.regions[region];
    const severity =
      r.redness + r.thickness + r.scratching + r.lichenification;
    const contrib = regionContribution(r.area, severity, factors[region]);
    regionContributions[region] = contrib;
    total += contrib;
  }
  const rounded = Math.round(total * 100) / 100;
  return {
    total: rounded,
    formattedTotal: Number.isInteger(rounded)
      ? String(rounded)
      : rounded.toFixed(2).replace(/0$/, '').replace(/\.$/, ''),
    regionContributions,
    disclaimer:
      'EASI (0–72) is an educational eczema severity index. It does not diagnose atopic dermatitis or authorize treatment.',
  };
}
