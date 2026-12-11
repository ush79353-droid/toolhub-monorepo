/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Busy ED with boarding and waiting-room delays',
  inputs: {
    edBeds: 20,
    hospitalBeds: 200,
    edPatients: 40,
    criticalCare: 2,
    admits: 10,
    lastAdmitWaitHours: 4,
    longestWrWaitHours: 2,
  },
  outputs: {
    score: 223.4,
    bandLabel: 'Dangerously overcrowded (≥181)',
  },
  prose:
    'With 40 ED patients in 20 beds, 10 admits among 200 hospital beds, 2 critical-care patients, a 4-hour admit boarding wait, and a 2-hour waiting-room wait, NEDOCS is 223.4 (Dangerously overcrowded).',
} as const;
