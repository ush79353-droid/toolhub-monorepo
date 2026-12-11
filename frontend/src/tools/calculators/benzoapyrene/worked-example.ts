/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cracow default exposure',
  inputs: {
    cityId: 'poland-cracow',
    outdoorBapNgM3: '5.4',
    timeOutdoorsHrs: '4',
    totalAirM3Day: '20',
    indoorsModifierPct: '10',
  },
  outputs: {
    bapInhaledNgYear: 36160,
    mainstreamNgPerCigarette: 14.86,
    cigaretteEquivalencePerYear: 2434,
    indoorsBapNgM3: 4.86,
  },
  prose:
    'With Cracow defaults (5.4 ng/m³ outdoor B[a]P, 4 h outdoors, 20 m³/day air, 10% indoor reduction), annual inhaled B[a]P is about 36160 ng (~2434 cigarette-equivalents/yr).',
} as const;
