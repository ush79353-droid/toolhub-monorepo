/**
 * Age-free legacy pediatric eGFR card (not CKiD U25 age-dependent κ).
 * 1) Bedside Schwartz (2009): 0.413 × height_cm / SCr_mg/dL
 * 2) CKiD cystatin-only: 70.69 × CysC^(-0.931)
 * 3) Combined CKiD 2009: 39.8 × (ht_m/SCr)^0.456 × (1.8/CysC)^0.418
 *    × (30/BUN)^0.079 × sexFactor × (ht_m/1.4)^0.179
 *    sexFactor = 1.076 male, 1.0 female
 */

import type { PediatricGfrMethodResult, Sex } from './types';

export function inchesToCm(inches: number): number {
  return inches * 2.54;
}

export function creatinineToMgDl(
  value: number,
  unit: 'mg/dL' | 'µmol/L',
): number {
  return unit === 'mg/dL' ? value : value / 88.4;
}

export function bedsideSchwartzEgfr(
  heightCm: number,
  scrMgDl: number,
): number {
  return (0.413 * heightCm) / scrMgDl;
}

export function ckidCystatinOnlyEgfr(cystatinMgL: number): number {
  return 70.69 * Math.pow(cystatinMgL, -0.931);
}

export function ckidCombinedEgfr(params: {
  heightCm: number;
  scrMgDl: number;
  cystatinMgL: number;
  bunMgDl: number;
  sex: Sex;
}): number {
  const htM = params.heightCm / 100;
  const sexFactor = params.sex === 'male' ? 1.076 : 1.0;
  return (
    39.8 *
    Math.pow(htM / params.scrMgDl, 0.456) *
    Math.pow(1.8 / params.cystatinMgL, 0.418) *
    Math.pow(30 / params.bunMgDl, 0.079) *
    sexFactor *
    Math.pow(htM / 1.4, 0.179)
  );
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export interface PediatricGfrNumeric {
  sex: Sex;
  heightCm: number | null;
  scrMgDl: number | null;
  cystatinMgL: number | null;
  bunMgDl: number | null;
}

export function calculatePediatricGfr(input: PediatricGfrNumeric): {
  bedside: PediatricGfrMethodResult;
  cystatinOnly: PediatricGfrMethodResult;
  combined: PediatricGfrMethodResult;
  formulaNote: string;
  disclaimer: string;
} {
  const { sex, heightCm, scrMgDl, cystatinMgL, bunMgDl } = input;

  let bedside: PediatricGfrMethodResult;
  if (heightCm != null && scrMgDl != null) {
    bedside = {
      name: 'Bedside Schwartz (creatinine)',
      value: round1(bedsideSchwartzEgfr(heightCm, scrMgDl)),
      available: true,
    };
  } else {
    bedside = {
      name: 'Bedside Schwartz (creatinine)',
      value: NaN,
      available: false,
      missing: 'Needs height and serum creatinine.',
    };
  }

  let cystatinOnly: PediatricGfrMethodResult;
  if (cystatinMgL != null) {
    cystatinOnly = {
      name: 'CKiD cystatin C only',
      value: round1(ckidCystatinOnlyEgfr(cystatinMgL)),
      available: true,
    };
  } else {
    cystatinOnly = {
      name: 'CKiD cystatin C only',
      value: NaN,
      available: false,
      missing: 'Needs serum cystatin C.',
    };
  }

  let combined: PediatricGfrMethodResult;
  if (
    heightCm != null &&
    scrMgDl != null &&
    cystatinMgL != null &&
    bunMgDl != null
  ) {
    combined = {
      name: 'CKiD combined (Cr + CysC + BUN)',
      value: round1(
        ckidCombinedEgfr({
          heightCm,
          scrMgDl,
          cystatinMgL,
          bunMgDl,
          sex,
        }),
      ),
      available: true,
    };
  } else {
    combined = {
      name: 'CKiD combined (Cr + CysC + BUN)',
      value: NaN,
      available: false,
      missing: 'Needs height, creatinine, cystatin C, and BUN.',
    };
  }

  return {
    bedside,
    cystatinOnly,
    combined,
    formulaNote:
      'Legacy age-free pediatric card: bedside 0.413×ht_cm/SCr; CKiD CysC 70.69×CysC^−0.931; combined CKiD 2009 with BUN and sex. Not the age-dependent CKiD U25 κ equations.',
    disclaimer:
      'Educational eGFR estimate for children — not a measured GFR or treatment decision. Confirm assay standardization (IDMS creatinine; cystatin method) with a clinician.',
  };
}
