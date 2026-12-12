/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Tinetti POMA screenshot fixture (moderate risk)',
  inputs: {
    sittingBalance: 1,
    risesFromChair: 2,
    attemptsToArise: 2,
    immediateStanding: 2,
    standingBalance: 1,
    nudged: 1,
    eyesClosed: 1,
    turningSteps: 0,
    turningSteadiness: 0,
    sittingDown: 0,
    indication: 1,
    stepLengthRight: 1,
    stepLengthLeft: 1,
    footClearanceRight: 1,
    footClearanceLeft: 1,
    symmetry: 1,
    continuity: 1,
    path: 1,
    trunk: 1,
    walkingStance: 1,
  },
  outputs: {
    balanceTotal: 10,
    gaitTotal: 10,
    total: 20,
    riskBand: 'moderate' as const,
    riskLabel: 'Moderate fall risk',
  },
  prose:
    'With Balance 10/16 and Gait 10/12 (total 20/28), the Tinetti POMA teaching bands classify moderate fall risk.',
} as const;
