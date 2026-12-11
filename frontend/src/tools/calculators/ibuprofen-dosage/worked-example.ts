/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '9.6 kg child on Infants’ MOTRIN® drops',
  inputs: {
    isSixMonthsOrOlder: true,
    weightText: '9.6',
    weightUnit: 'kg' as const,
  },
  outputs: {
    status: 'labeled_dose' as const,
    weightKg: 9.6,
    weightLb: 21.164377169279998,
    productId: 'infants_drops',
    doseMl: 1.875,
    doseMg: 75,
    doseLine: '1.875 mL (75 mg ibuprofen)',
  },
  prose:
    'A child weighing 9.6 kg (about 21.164377169279998 lb) maps to the Infants’ MOTRIN® 18–23 lb band at 1.875 mL (75 mg ibuprofen) per dose.',
} as const;
