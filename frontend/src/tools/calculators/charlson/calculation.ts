/**
 * Charlson Comorbidity Index (Charlson ME et al., J Chronic Dis 1987).
 * Age-adjusted weights and 10-year survival model as commonly taught
 * alongside the original index (e.g. Omni Calculator CCI reference).
 *
 * Survival (cohort-level estimate, not personal prognosis):
 *   S₁₀ = 0.983^(exp(0.9 × CCI))
 *
 * Educational only — does not diagnose or guide treatment.
 */

import type {
  AgeBand,
  CharlsonInput,
  CharlsonPointBreakdown,
  CharlsonResult,
  Diabetes,
  LiverDisease,
  Malignancy,
  YesNo,
} from './types';

export const SOURCE_NOTE =
  'Charlson Comorbidity Index (Charlson ME et al., J Chronic Dis 1987): weighted comorbidities plus age adjustment for patients ≥50. Ten-year survival uses the published transformation S₁₀ = 0.983^(exp(0.9 × CCI)) — a population estimate, not an individual forecast.';

export const DISCLAIMER =
  'Educational comorbidity scoring only. CCI versions and ICD mappings differ across studies; this worksheet matches the classic teaching weights shown in common references. Not for treatment or prognosis decisions without clinician judgment.';

const SURVIVAL_BASE = 0.983;
const SURVIVAL_EXP_COEFF = 0.9;

export function ageBandPoints(band: AgeBand): number {
  switch (band) {
    case 'lt50':
      return 0;
    case '50_59':
      return 1;
    case '60_69':
      return 2;
    case '70_79':
      return 3;
    case '80_plus':
      return 4;
    default:
      return 0;
  }
}

export function yesNoPoints(value: YesNo, weight: number): number {
  return value === 'yes' ? weight : 0;
}

export function liverDiseasePoints(value: LiverDisease): number {
  switch (value) {
    case 'mild':
      return 1;
    case 'moderate_severe':
      return 3;
    default:
      return 0;
  }
}

export function diabetesPoints(value: Diabetes): number {
  switch (value) {
    case 'without_complications':
      return 1;
    case 'with_complications':
      return 2;
    default:
      return 0;
  }
}

export function malignancyPoints(value: Malignancy): number {
  switch (value) {
    case 'localized':
      return 2;
    case 'metastatic':
      return 6;
    default:
      return 0;
  }
}

export function computeBreakdown(input: CharlsonInput): CharlsonPointBreakdown {
  return {
    age: ageBandPoints(input.ageBand),
    myocardialInfarction: yesNoPoints(input.myocardialInfarction, 1),
    congestiveHeartFailure: yesNoPoints(input.congestiveHeartFailure, 1),
    peripheralVascularDisease: yesNoPoints(input.peripheralVascularDisease, 1),
    cerebrovascularDisease: yesNoPoints(input.cerebrovascularDisease, 1),
    dementia: yesNoPoints(input.dementia, 1),
    chronicPulmonaryDisease: yesNoPoints(input.chronicPulmonaryDisease, 1),
    rheumatologicDisease: yesNoPoints(input.rheumatologicDisease, 1),
    pepticUlcerDisease: yesNoPoints(input.pepticUlcerDisease, 1),
    liverDisease: liverDiseasePoints(input.liverDisease),
    diabetes: diabetesPoints(input.diabetes),
    hemiplegiaOrParaplegia: yesNoPoints(input.hemiplegiaOrParaplegia, 2),
    renalDisease: yesNoPoints(input.renalDisease, 2),
    malignancy: malignancyPoints(input.malignancy),
    leukemia: yesNoPoints(input.leukemia, 2),
    lymphoma: yesNoPoints(input.lymphoma, 2),
    aids: yesNoPoints(input.aids, 6),
  };
}

export function sumBreakdown(points: CharlsonPointBreakdown): number {
  return (Object.values(points) as number[]).reduce((a, b) => a + b, 0);
}

/** Ten-year survival probability using unrounded CCI score. */
export function tenYearSurvivalFromScore(score: number): number {
  const exponent = Math.exp(SURVIVAL_EXP_COEFF * score);
  return Math.pow(SURVIVAL_BASE, exponent);
}

export function formatSurvivalPercent(fraction: number): string {
  if (!Number.isFinite(fraction)) return '';
  return `${Math.round(fraction * 100)}%`;
}

export function isInputComplete(input: CharlsonInput): boolean {
  if (input.ageBand === '') return false;
  if (
    input.myocardialInfarction === '' ||
    input.congestiveHeartFailure === '' ||
    input.peripheralVascularDisease === '' ||
    input.cerebrovascularDisease === '' ||
    input.dementia === '' ||
    input.chronicPulmonaryDisease === '' ||
    input.rheumatologicDisease === '' ||
    input.pepticUlcerDisease === '' ||
    input.liverDisease === '' ||
    input.diabetes === '' ||
    input.hemiplegiaOrParaplegia === '' ||
    input.renalDisease === '' ||
    input.malignancy === '' ||
    input.leukemia === '' ||
    input.lymphoma === '' ||
    input.aids === ''
  ) {
    return false;
  }
  return true;
}

export function calculateCharlson(input: CharlsonInput): CharlsonResult | null {
  if (!isInputComplete(input)) return null;

  const points = computeBreakdown(input);
  const score = sumBreakdown(points);
  const tenYearSurvival = tenYearSurvivalFromScore(score);

  return {
    score,
    points,
    tenYearSurvival,
    formattedTenYearSurvivalPercent: formatSurvivalPercent(tenYearSurvival),
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

/** Screenshot teaching example: age 53, controlled diabetes, prior MI → CCI 3. */
export function exampleThreePointFixture(): CharlsonInput {
  return {
    ageBand: '50_59',
    myocardialInfarction: 'yes',
    congestiveHeartFailure: 'no',
    peripheralVascularDisease: 'no',
    cerebrovascularDisease: 'no',
    dementia: 'no',
    chronicPulmonaryDisease: 'no',
    rheumatologicDisease: 'no',
    pepticUlcerDisease: 'no',
    liverDisease: 'none',
    diabetes: 'without_complications',
    hemiplegiaOrParaplegia: 'no',
    renalDisease: 'no',
    malignancy: 'none',
    leukemia: 'no',
    lymphoma: 'no',
    aids: 'no',
  };
}

/** Deterministic fixture: under 50, no comorbidities → CCI 0, ~98.3% survival (display 98%). */
export function zeroScoreFixture(): CharlsonInput {
  return {
    ageBand: 'lt50',
    myocardialInfarction: 'no',
    congestiveHeartFailure: 'no',
    peripheralVascularDisease: 'no',
    cerebrovascularDisease: 'no',
    dementia: 'no',
    chronicPulmonaryDisease: 'no',
    rheumatologicDisease: 'no',
    pepticUlcerDisease: 'no',
    liverDisease: 'none',
    diabetes: 'none',
    hemiplegiaOrParaplegia: 'no',
    renalDisease: 'no',
    malignancy: 'none',
    leukemia: 'no',
    lymphoma: 'no',
    aids: 'no',
  };
}