/**
 * Weighted Blanket Calculator — body weight × preference % → starting blanket weight.
 * Shopping guideline only — not medical advice. Internal mass unit: kilograms.
 */

export type BlanketMode = 'single' | 'couple';

export type WeightUnit = 'kg' | 'lb';

export type PreferencePreset = 'light' | 'standard' | 'heavier' | 'custom';

export const WEIGHT_UNIT_LABELS: Record<WeightUnit, string> = {
  kg: 'kg',
  lb: 'lb',
};

export const MODE_LABELS: Record<BlanketMode, string> = {
  single: 'Single person',
  couple: 'Couple',
};

export const PRESET_LABELS: Record<PreferencePreset, string> = {
  light: 'Light (7%)',
  standard: 'Standard (10%)',
  heavier: 'Heavier (12%)',
  custom: 'Custom %',
};

export const PRESET_PERCENTS: Record<
  Exclude<PreferencePreset, 'custom'>,
  number
> = {
  light: 7,
  standard: 10,
  heavier: 12,
};

export interface BlanketCommercialSize {
  weightLb: number;
  weightKg: number;
  label: string;
}

export interface WeightedBlanketInput {
  mode: BlanketMode;
  person1Weight: string;
  person1Unit: WeightUnit;
  person2Weight: string;
  person2Unit: WeightUnit;
  preferencePreset: PreferencePreset;
  customPercent: string;
}

export interface WeightedBlanketResult {
  mode: BlanketMode;
  person1Kg: number;
  person2Kg: number | null;
  totalBodyWeightKg: number;
  preferencePercent: number;
  estimatedBlanketWeightKg: number;
  estimatedBlanketWeightLb: number;
  individual1Kg: number;
  individual2Kg: number | null;
  shoppingRangeMinKg: number;
  shoppingRangeMaxKg: number;
  closest: BlanketCommercialSize | null;
  lighter: BlanketCommercialSize | null;
  heavier: BlanketCommercialSize | null;
  suggestSeparateBlankets: boolean;
  safetyBlocked: boolean;
  explanation: string;
  fitNotes: string[];
  warnings: string[];
  formulaSteps: string[];
}

export type WeightedBlanketFieldErrors = {
  person1Weight?: string;
  person2Weight?: string;
  customPercent?: string;
  form?: string;
};

export function createEmptyInput(): WeightedBlanketInput {
  return {
    mode: 'single',
    person1Weight: '70',
    person1Unit: 'kg',
    person2Weight: '60',
    person2Unit: 'kg',
    preferencePreset: 'standard',
    customPercent: '10',
  };
}

export function createBlankInput(): WeightedBlanketInput {
  return {
    ...createEmptyInput(),
    person1Weight: '',
    person2Weight: '',
    customPercent: '',
  };
}
