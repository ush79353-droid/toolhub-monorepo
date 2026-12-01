import {
  POPULATION_PRESETS,
  VACCINE_BRANDS,
  type VaccineEfficacyInput,
  type VaccineEfficacyResult,
} from './types';

export const SOURCE_NOTE =
  'Historical educational vaccine-efficacy illustration (early COVID-19 trial-era relative risk reduction against serious complications). Assumes a scenario where everyone in the population is infected — not a current individual prognosis.';

export function getBrand(id: string) {
  return VACCINE_BRANDS.find((b) => b.id === id) ?? VACCINE_BRANDS[0];
}

export function getPopulationPreset(id: string) {
  return POPULATION_PRESETS.find((p) => p.id === id) ?? POPULATION_PRESETS[0];
}

export function applyEfficacy(
  before: number,
  efficacy: number,
): { after: number; saved: number } {
  const after = Math.round(before * (1 - efficacy));
  return { after, saved: before - after };
}

/**
 * before = round(population × baselineRisk)
 * after = round(before × (1 − efficacy))
 * saved = before − after
 */
export function calculateVaccineEfficacy(
  input: VaccineEfficacyInput,
): VaccineEfficacyResult | null {
  const brand = getBrand(input.brand);
  const preset = getPopulationPreset(input.populationPreset);
  const population = Number(input.populationRaw);
  if (!Number.isFinite(population) || population < 0) return null;

  const before = Math.round(population * preset.baselineRisk);
  const { after, saved } = applyEfficacy(before, brand.efficacy);

  return {
    efficacyPercent: Math.round(brand.efficacy * 1000) / 10,
    population,
    beforeVaccination: before,
    afterVaccination: after,
    peopleSaved: saved,
    brandLabel: brand.label,
    trivia: brand.trivia ?? null,
    scenarioNote:
      'Historical cohort illustration assuming everyone becomes infected. Not a current risk estimate or personal medical advice.',
  };
}
