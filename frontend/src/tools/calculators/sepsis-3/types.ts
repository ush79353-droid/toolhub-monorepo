/** Sepsis-3 criteria decision screen (educational). */

export type TriState = '' | 'low' | 'high';
export type YesNo = '' | 'yes' | 'no';

export interface Sepsis3Input {
  qsofa: TriState; // low = <2, high = ≥2
  sofa: TriState; // low = <2, high = ≥2 (acute increase proxy)
  vasopressors: YesNo;
  lactate: TriState; // low = ≤2, high = >2
}

export interface Sepsis3Result {
  classification: 'incomplete' | 'not_sepsis' | 'sepsis' | 'septic_shock_possible';
  headline: string;
  detail: string;
  disclaimer: string;
}

export type Sepsis3FieldErrors = Record<string, never>;

export function createDefaultInput(): Sepsis3Input {
  return { qsofa: '', sofa: '', vasopressors: '', lactate: '' };
}

export function createEmptyInput(): Sepsis3Input {
  return createDefaultInput();
}

export function inputsEqual(a: Sepsis3Input, b: Sepsis3Input): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
