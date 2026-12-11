/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ganzoni deficit for 70 kg at Hb 9 to 15 g/dL',
  inputs: {
    weightKg: 70,
    actualHemoglobinGPerDl: 9,
    targetHemoglobinGPerDl: 15,
  },
  outputs: {
    hemoglobinDeficitMg: 1008,
    ironStoresMg: 500,
    deficitMg: 1508,
    formattedDeficitMg: '1,508',
  },
  prose:
    'For a 70 kg adult with hemoglobin 9 g/dL targeting 15 g/dL, the Ganzoni iron deficit is 1,508 mg (1,008 mg hemoglobin deficit plus 500 mg stores).',
} as const;
