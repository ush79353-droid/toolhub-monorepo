/** Historical COVID primary-series max-immunity date estimator (CDC 14-day rule). */

export type VaccineBrand =
  | 'pfizer'
  | 'moderna'
  | 'astrazeneca'
  | 'jj'
  | 'sputnik'
  | 'sinopharm';

export interface MaxVaccineImmunityInput {
  brand: VaccineBrand;
  firstDoseRaw: string;
  secondOnSchedule: 'yes' | 'no';
  secondDoseRaw: string;
}

export interface MaxVaccineImmunityResult {
  brand: VaccineBrand;
  brandLabel: string;
  firstDoseIso: string;
  finalDoseIso: string;
  maxImmunityIso: string;
  daysFromFirst: number;
  postFinalDoseDays: number;
  singleDose: boolean;
  assumptionNote: string;
  disclaimer: string;
}

export type MaxVaccineImmunityFieldErrors = {
  firstDoseRaw?: string;
  secondDoseRaw?: string;
};

export function createDefaultInput(): MaxVaccineImmunityInput {
  return {
    brand: 'pfizer',
    firstDoseRaw: '',
    secondOnSchedule: 'yes',
    secondDoseRaw: '',
  };
}

export function createEmptyInput(): MaxVaccineImmunityInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: MaxVaccineImmunityInput,
  b: MaxVaccineImmunityInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
