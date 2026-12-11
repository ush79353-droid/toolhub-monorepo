/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Room-air sea-level A–a gradient',
  inputs: {
    ageYears: 57,
    fio2Percent: 21,
    paco2: 45,
    pao2: 70,
    gasUnit: 'mmHg' as const,
    atmPressure: 760,
    atmUnit: 'mmHg' as const,
    resultUnit: 'mmHg' as const,
  },
  outputs: {
    aaGradientMmHg: 23.47999999999999,
    expectedForAgeMmHg: 18.25,
    pao2AlveolarMmHg: 93.47999999999999,
    formattedGradient: '23.5 mmHg',
    formattedExpected: '18.3 mmHg',
  },
  prose:
    'At age 57 on room air (FiO₂ 21%, PaCO₂ 45 mmHg, PaO₂ 70 mmHg, Patm 760 mmHg), the A–a gradient is 23.5 mmHg versus an age-expected 18.3 mmHg.',
} as const;
