/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Room CFM from imperial dimensions and ACH',
  inputs: {
    lengthFt: 20,
    widthFt: 15,
    heightFt: 8,
    ach: 6,
  },
  outputs: {
    cfm: 240,
  },
  prose:
    'A 20×15×8 ft room at 6 air changes per hour needs 240 CFM of ventilation airflow.',
} as const;
