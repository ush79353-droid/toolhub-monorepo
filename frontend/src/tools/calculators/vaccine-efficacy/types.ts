export type VaccineBrandId =
  | 'pfizer'
  | 'moderna'
  | 'astrazeneca'
  | 'jj'
  | 'novavax';

export type PopulationPresetId =
  | 'high_school'
  | 'small_town'
  | 'city_block'
  | 'custom';

export interface VaccineBrand {
  readonly id: VaccineBrandId;
  readonly label: string;
  /** Historical relative efficacy against serious complications (decimal 0–1). */
  readonly efficacy: number;
  readonly trivia?: string;
}

export interface PopulationPreset {
  readonly id: PopulationPresetId;
  readonly label: string;
  readonly defaultSize: number;
  /**
   * Baseline serious-complication risk if everyone were infected
   * (historical educational scenario).
   */
  readonly baselineRisk: number;
}

export interface VaccineEfficacyInput {
  brand: VaccineBrandId;
  populationPreset: PopulationPresetId;
  populationRaw: string;
}

export interface VaccineEfficacyResult {
  efficacyPercent: number;
  population: number;
  beforeVaccination: number;
  afterVaccination: number;
  peopleSaved: number;
  brandLabel: string;
  trivia: string | null;
  scenarioNote: string;
}

export type VaccineEfficacyFieldErrors = {
  form?: string;
  populationRaw?: string;
};

export const VACCINE_BRANDS: readonly VaccineBrand[] = [
  {
    id: 'pfizer',
    label: 'Pfizer-BioNTech',
    efficacy: 0.92,
    trivia:
      'Basketball player Michael Jordan had an efficacy of 49.5% — if he wanted to be as effective as the vaccine, he\'d have to almost double all his scores!',
  },
  {
    id: 'moderna',
    label: 'Moderna',
    efficacy: 0.94,
  },
  {
    id: 'astrazeneca',
    label: 'AstraZeneca',
    efficacy: 0.7,
  },
  {
    id: 'jj',
    label: "Johnson & Johnson's Janssen",
    efficacy: 0.66,
  },
  {
    id: 'novavax',
    label: 'Novavax',
    efficacy: 0.9,
  },
] as const;

/** High-school average fixture: 526 people → 100 serious complications before (risk = 100/526). */
export const HIGH_SCHOOL_RISK = 100 / 526;

export const POPULATION_PRESETS: readonly PopulationPreset[] = [
  {
    id: 'high_school',
    label: 'High-school (average)',
    defaultSize: 526,
    baselineRisk: HIGH_SCHOOL_RISK,
  },
  {
    id: 'small_town',
    label: 'Small town',
    defaultSize: 5000,
    baselineRisk: HIGH_SCHOOL_RISK,
  },
  {
    id: 'city_block',
    label: 'City block',
    defaultSize: 2000,
    baselineRisk: HIGH_SCHOOL_RISK,
  },
  {
    id: 'custom',
    label: 'Custom population',
    defaultSize: 526,
    baselineRisk: HIGH_SCHOOL_RISK,
  },
] as const;

export function createDefaultInput(): VaccineEfficacyInput {
  return {
    brand: 'pfizer',
    populationPreset: 'high_school',
    populationRaw: '526',
  };
}

export function createEmptyInput(): VaccineEfficacyInput {
  return {
    brand: 'pfizer',
    populationPreset: 'high_school',
    populationRaw: '',
  };
}

export function inputsEqual(
  a: VaccineEfficacyInput,
  b: VaccineEfficacyInput,
): boolean {
  return (
    a.brand === b.brand &&
    a.populationPreset === b.populationPreset &&
    a.populationRaw === b.populationRaw
  );
}
