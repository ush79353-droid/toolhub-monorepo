/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FIB-4 at age 50 with AST/ALT 100 and platelets 200',
  inputs: {
    ageYears: 50,
    ast: 100,
    alt: 100,
    plateletsX10e9: 200,
  },
  outputs: {
    fib4: 2.5,
    apri: 1.25,
    formattedFib4: '2.5',
    formattedApri: '1.25',
    ageOutsidePeakWindow: false,
  },
  prose:
    'At age 50 with AST 100, ALT 100, and platelets 200×10^9/L, FIB-4 is 2.5 and APRI is 1.25.',
} as const;
