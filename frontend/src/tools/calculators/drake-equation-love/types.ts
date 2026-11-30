/**
 * Drake Equation for Love — illustrative multiplicative dating-pool model.
 * Not a validated predictor of love, matching, or marriage.
 */

export type LocationMode = 'labeled' | 'custom';

export type RelationshipGoal =
  | 'long_term'
  | 'marriage'
  | 'casual'
  | 'exploring'
  | 'unspecified';

export type GenderPref =
  | 'women'
  | 'men'
  | 'nonbinary'
  | 'no_preference'
  | 'other';

export const RELATIONSHIP_GOAL_LABELS: Record<RelationshipGoal, string> = {
  long_term: 'Long-term relationship',
  marriage: 'Marriage',
  casual: 'Casual dating',
  exploring: 'Exploring connections',
  unspecified: 'Prefer not to specify',
};

export const GENDER_PREF_LABELS: Record<GenderPref, string> = {
  women: 'Women',
  men: 'Men',
  nonbinary: 'Nonbinary people',
  no_preference: 'No gender preference',
  other: 'Another preference (describe below)',
};

export const MODEL_NOTE =
  'Illustrative Drake-style product of user-supplied fractions. Factors may overlap in real populations; this is not a prediction of finding love.';

export interface DrakeLoveInput {
  locationMode: LocationMode;
  locationLabel: string;
  population: string;
  yourAge: string;
  relationshipGoal: RelationshipGoal;
  genderPrefs: GenderPref[];
  genderOtherNote: string;
  partnerAgeMin: string;
  partnerAgeMax: string;
  ageFractionPct: string;
  genderFractionPct: string;
  availabilityPct: string;
  mutualInterestPct: string;
  lifestylePct: string;
  valuesPct: string;
  additionalPct: string;
  advancedOpen: boolean;
  encounterOpen: boolean;
  encounters: string;
  encounterCompatPct: string;
  scenarioOpen: boolean;
  scenarioPopulation: string;
  scenarioAgePct: string;
  scenarioAvailabilityPct: string;
  scenarioLifestylePct: string;
  scenarioValuesPct: string;
  scenarioAdditionalPct: string;
  scenarioMutualPct: string;
  scenarioGenderPct: string;
}

export interface FunnelStage {
  id: string;
  label: string;
  remaining: number;
  fractionUsed: number;
}

export interface EncounterResult {
  encounters: number;
  q: number;
  probability: number;
}

export interface ScenarioCompare {
  partnersA: number;
  partnersB: number;
  absoluteDiff: number;
  percentDiff: number | null;
}

export interface DrakeLoveResult {
  population: number;
  estimatedPartners: number;
  compatiblePctOfPopulation: number;
  ineligiblePopulation: number;
  stages: FunnelStage[];
  factors: {
    age: number;
    gender: number;
    availability: number;
    mutual: number;
    lifestyle: number;
    values: number;
    additional: number;
  };
  encounter: EncounterResult | null;
  scenario: ScenarioCompare | null;
  modelNote: string;
  warnings: string[];
}

export type DrakeLoveFieldErrors = Partial<
  Record<
    | 'form'
    | 'population'
    | 'yourAge'
    | 'partnerAgeMin'
    | 'partnerAgeMax'
    | 'ageFractionPct'
    | 'genderFractionPct'
    | 'availabilityPct'
    | 'mutualInterestPct'
    | 'lifestylePct'
    | 'valuesPct'
    | 'additionalPct'
    | 'encounters'
    | 'encounterCompatPct'
    | 'scenarioPopulation'
    | 'scenarioAgePct'
    | 'scenarioAvailabilityPct'
    | 'scenarioLifestylePct'
    | 'scenarioValuesPct'
    | 'scenarioAdditionalPct'
    | 'scenarioMutualPct'
    | 'scenarioGenderPct'
    | 'genderPrefs',
    string
  >
>;

/** Illustrative defaults matching the worked example (1M → 600). */
export function createEmptyInput(): DrakeLoveInput {
  return {
    locationMode: 'custom',
    locationLabel: 'My city / region',
    population: '1000000',
    yourAge: '28',
    relationshipGoal: 'long_term',
    genderPrefs: ['no_preference'],
    genderOtherNote: '',
    partnerAgeMin: '25',
    partnerAgeMax: '40',
    ageFractionPct: '20',
    genderFractionPct: '50',
    availabilityPct: '30',
    mutualInterestPct: '20',
    lifestylePct: '50',
    valuesPct: '40',
    additionalPct: '50',
    advancedOpen: false,
    encounterOpen: false,
    encounters: '50',
    encounterCompatPct: '0.06',
    scenarioOpen: false,
    scenarioPopulation: '1000000',
    scenarioAgePct: '25',
    scenarioAvailabilityPct: '30',
    scenarioLifestylePct: '60',
    scenarioValuesPct: '50',
    scenarioAdditionalPct: '50',
    scenarioMutualPct: '20',
    scenarioGenderPct: '50',
  };
}

export function createBlankInput(): DrakeLoveInput {
  return {
    ...createEmptyInput(),
    locationLabel: '',
    population: '',
    yourAge: '',
    partnerAgeMin: '',
    partnerAgeMax: '',
    ageFractionPct: '',
    genderFractionPct: '',
    availabilityPct: '',
    mutualInterestPct: '',
    lifestylePct: '',
    valuesPct: '',
    additionalPct: '',
    encounters: '',
    encounterCompatPct: '',
    scenarioPopulation: '',
    scenarioAgePct: '',
    scenarioAvailabilityPct: '',
    scenarioLifestylePct: '',
    scenarioValuesPct: '',
    scenarioAdditionalPct: '',
    scenarioMutualPct: '',
    scenarioGenderPct: '',
    genderPrefs: [],
    advancedOpen: false,
    encounterOpen: false,
    scenarioOpen: false,
  };
}

export const EXAMPLE_PRESETS = [
  {
    id: 'ex1',
    label: '1M → 600 example',
    patch: {
      population: '1000000',
      ageFractionPct: '20',
      genderFractionPct: '50',
      availabilityPct: '30',
      mutualInterestPct: '20',
      lifestylePct: '50',
      valuesPct: '40',
      additionalPct: '50',
    },
  },
  {
    id: 'ex2',
    label: 'Smaller town',
    patch: {
      population: '50000',
      ageFractionPct: '18',
      genderFractionPct: '45',
      availabilityPct: '25',
      mutualInterestPct: '15',
      lifestylePct: '40',
      valuesPct: '35',
      additionalPct: '50',
    },
  },
] as const;

export const DEFAULT_ASSUMPTION_PCTS = {
  ageFractionPct: '20',
  genderFractionPct: '50',
  availabilityPct: '30',
  mutualInterestPct: '20',
  lifestylePct: '50',
  valuesPct: '40',
  additionalPct: '50',
} as const;
