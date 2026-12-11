/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Square-wave mean airway pressure',
  inputs: {
    mode: 'totalCycleTime' as const,
    totalCycleTime: 4,
    frequency: null,
    inspiratoryTime: 1,
    timeUnit: 'sec' as const,
    k: 1,
    peep: 5,
    pip: 25,
    pressureUnit: 'cmH2O' as const,
  },
  outputs: {
    meanAirwayPressure: 10,
    formatted: '10',
    dutyFraction: 0.25,
    explanation:
      'Pmean = PEEP + k×(PIP−PEEP)×(Ti/Ttot) = 5 + 1×(25−5)×(0.25) ≈ 10 cmH₂O.',
  },
  prose:
    'With PEEP 5 cmH₂O, PIP 25 cmH₂O, Ti 1 s, and Ttot 4 s (k = 1), mean airway pressure is 10 cmH₂O.',
} as const;
