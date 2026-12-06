/**
 * Pediatric liquid dose volume from a clinician/label prescribed dose.
 *
 * Omni Pediatric Dose Calculator formulas
 * (https://www.omnicalculator.com/health/pediatric-dose):
 *
 * concentration (mg/mL) = mass_mg / volume_mL
 *
 * mg/kg/day:
 *   mL/dose = (dose_mg × weight_kg) / (concentration × doses_per_day)
 * mg/kg/dose:
 *   mL/dose = (dose_mg × weight_kg) / concentration
 * mg/day:
 *   mL/dose = dose_mg / (concentration × doses_per_day)
 * mg/dose:
 *   mL/dose = dose_mg / concentration
 *
 * daily volume = mL/dose × doses_per_day
 *
 * µg ↔ mg: 1 mg = 1000 µg. Weight lb → kg via 0.45359237.
 *
 * Educational unit conversion only — not a prescription, max-dose check, or
 * clinical recommendation. Dose must come from a clinician or product label.
 */

import type {
  DoseBasis,
  DoseFrequency,
  DoseMassUnit,
  PediatricDoseResult,
  WeightUnit,
} from './types';

export const KG_PER_LB = 0.45359237;
export const UG_PER_MG = 1000;

export const SOURCE_NOTE =
  'Volume formulas match the Omni Pediatric Dose Calculator / common nursing mg→mL teaching: mL/dose depends on whether the order is per kg per day, per kg per dose, per day, or per dose; concentration = labeled mass ÷ labeled volume.';

export const DISCLAIMER =
  'Educational liquid-volume worksheet only. Enter the dose exactly as prescribed or labeled. This tool does not choose a drug, check maximum doses, allergies, or contraindications, and cannot replace a clinician or pharmacist. Patient values are not stored.';

export const FREQUENCY_OPTIONS: {
  value: DoseFrequency;
  label: string;
  dosesPerDay: number;
}[] = [
  { value: 'qd', label: 'qd — once a day', dosesPerDay: 1 },
  { value: 'bid', label: 'bid — twice a day', dosesPerDay: 2 },
  { value: 'tid', label: 'tid — three times a day', dosesPerDay: 3 },
  { value: 'qid', label: 'qid — four times a day', dosesPerDay: 4 },
  { value: 'q24h', label: 'q24h — every 24 hours', dosesPerDay: 1 },
  { value: 'q12h', label: 'q12h — every 12 hours', dosesPerDay: 2 },
  { value: 'q8h', label: 'q8h — every 8 hours', dosesPerDay: 3 },
  { value: 'q6h', label: 'q6h — every 6 hours', dosesPerDay: 4 },
  { value: 'q4h', label: 'q4h — every 4 hours', dosesPerDay: 6 },
  { value: 'q3h', label: 'q3h — every 3 hours', dosesPerDay: 8 },
  { value: 'q2h', label: 'q2h — every 2 hours', dosesPerDay: 12 },
  { value: 'q1h', label: 'q1h — every hour', dosesPerDay: 24 },
];

export const BASIS_OPTIONS: { value: DoseBasis; label: string }[] = [
  { value: 'perKgDay', label: '/kg/day' },
  { value: 'perKgDose', label: '/kg/dose' },
  { value: 'perDay', label: '/day' },
  { value: 'perDose', label: '/dose' },
];

export function massToMg(value: number, unit: DoseMassUnit): number {
  return unit === 'ug' ? value / UG_PER_MG : value;
}

export function weightToKg(value: number, unit: WeightUnit): number {
  return unit === 'lb' ? value * KG_PER_LB : value;
}

export function weightFromKg(kg: number, unit: WeightUnit): number {
  return unit === 'lb' ? kg / KG_PER_LB : kg;
}

export function dosesPerDay(frequency: DoseFrequency): number {
  const row = FREQUENCY_OPTIONS.find((f) => f.value === frequency);
  return row?.dosesPerDay ?? 1;
}

export function frequencyLabel(frequency: DoseFrequency): string {
  return (
    FREQUENCY_OPTIONS.find((f) => f.value === frequency)?.label ?? frequency
  );
}

export function basisLabel(basis: DoseBasis, massUnit: DoseMassUnit): string {
  const u = massUnit === 'ug' ? 'µg' : 'mg';
  switch (basis) {
    case 'perKgDay':
      return `${u}/kg/day`;
    case 'perKgDose':
      return `${u}/kg/dose`;
    case 'perDay':
      return `${u}/day`;
    case 'perDose':
      return `${u}/dose`;
  }
}

export function formatVolumeMl(ml: number): string {
  if (!Number.isFinite(ml)) return '';
  const rounded = Math.round(ml * 1000) / 1000;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export interface PediatricDoseNumericInput {
  doseMg: number;
  basis: DoseBasis;
  weightKg: number;
  frequency: DoseFrequency;
  concentrationMgPerMl: number;
}

/**
 * Returns mL per administration. Returns null if inputs are non-finite or
 * concentration/frequency invalid.
 */
export function volumeMlPerDose(input: PediatricDoseNumericInput): number | null {
  const { doseMg, basis, weightKg, frequency, concentrationMgPerMl } = input;
  const n = dosesPerDay(frequency);
  if (
    !Number.isFinite(doseMg) ||
    !Number.isFinite(weightKg) ||
    !Number.isFinite(concentrationMgPerMl) ||
    doseMg <= 0 ||
    weightKg <= 0 ||
    concentrationMgPerMl <= 0 ||
    n <= 0
  ) {
    return null;
  }

  switch (basis) {
    case 'perKgDay':
      return (doseMg * weightKg) / (concentrationMgPerMl * n);
    case 'perKgDose':
      return (doseMg * weightKg) / concentrationMgPerMl;
    case 'perDay':
      return doseMg / (concentrationMgPerMl * n);
    case 'perDose':
      return doseMg / concentrationMgPerMl;
  }
}

export function calculatePediatricDose(
  input: PediatricDoseNumericInput & {
    doseMassUnit: DoseMassUnit;
  },
): PediatricDoseResult | null {
  const mlPerDose = volumeMlPerDose(input);
  if (mlPerDose === null) return null;
  const n = dosesPerDay(input.frequency);
  const mlPerDay = mlPerDose * n;
  return {
    mlPerDose,
    mlPerDay,
    formattedMlPerDose: formatVolumeMl(mlPerDose),
    formattedMlPerDay: formatVolumeMl(mlPerDay),
    dosesPerDay: n,
    concentrationMgPerMl: input.concentrationMgPerMl,
    doseMgNormalized: input.doseMg,
    weightKg: input.weightKg,
    basisLabel: basisLabel(input.basis, input.doseMassUnit),
    frequencyLabel: frequencyLabel(input.frequency),
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
