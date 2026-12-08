import type { TramadolForDogsInput, TramadolForDogsResult } from './types';

/** Omni metric teaching rates (mg per kg body weight). */
export const MIN_MG_PER_KG = 2;
export const MAX_MG_PER_KG = 5;
export const MAX_ALLOWED_MG_PER_KG = 10;
export const TABLET_MG = 25;

export const SOURCE_NOTE =
  'Omni Tramadol for dogs: min 2 mg/kg, max 5 mg/kg, daily ceiling 10 mg/kg; 25 mg tablet count = min dose ÷ 25. Equivalent to Omni lb factors 0.9 / 2.25 / 4.54.';

export const DISCLAIMER =
  'Prescription-only opioid — not a veterinary prescription or dosing order. A veterinarian must direct use; do not self-medicate. Seek urgent care for overdose signs (sedation, seizures, vomiting).';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

/**
 * Educational tramadol dose range from body weight (kg).
 * https://www.omnicalculator.com/biology/tramadol-for-dogs
 */
export function calculateTramadolForDogs(
  input: TramadolForDogsInput,
): TramadolForDogsResult {
  const t = input.weightKg.trim();
  if (!t) throw new Error('Enter the dog’s weight in kilograms.');
  const weightKg = Number(t);
  if (!Number.isFinite(weightKg) || weightKg <= 0) {
    throw new Error('Weight must be a positive number of kilograms.');
  }

  const minimumDoseMg = round(weightKg * MIN_MG_PER_KG, 2);
  const maximumDoseMg = round(weightKg * MAX_MG_PER_KG, 2);
  const maximumDoseAllowedMg = round(weightKg * MAX_ALLOWED_MG_PER_KG, 2);
  const minimumDoseTablets25mg = round(minimumDoseMg / TABLET_MG, 2);

  return {
    weightKg: round(weightKg, 4),
    minimumDoseMg,
    maximumDoseMg,
    maximumDoseAllowedMg,
    minimumDoseTablets25mg,
    interpretation: `Suggested range ≈ ${minimumDoseMg}–${maximumDoseMg} mg; do not exceed ≈ ${maximumDoseAllowedMg} mg/day without veterinary order (~${minimumDoseTablets25mg} × 25 mg at the low end).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
