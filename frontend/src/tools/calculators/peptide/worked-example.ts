/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 mg vial, 250 mcg dose on U-100',
  inputs: {
    vialMassText: '5',
    vialMassUnit: 'mg' as const,
    diluentMlText: '1',
    doseText: '250',
    doseUnit: 'mcg' as const,
    syringeUnitsPerMlText: '100',
  },
  outputs: {
    concentrationMcgPerMl: 5000,
    drawVolumeMl: 0.05,
    syringeUnits: 5,
    formattedUnits: '5',
  },
  prose:
    'A 5 mg vial in 1 mL diluent is 5000 mcg/mL; a 250 mcg dose draws 0.05 mL, or 5 marks on a 100 marks/mL syringe.',
} as const;
