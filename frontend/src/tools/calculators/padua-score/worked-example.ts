/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age ≥70 plus active cancer',
  inputs: {
    age70Plus: true,
    obesityBmi30: false,
    reducedMobility: false,
    hormonalTreatment: false,
    activeCancer: true,
    traumaOrSurgeryMonth: false,
    previousVte: false,
    thrombophilia: false,
    heartOrRespiratoryFailure: false,
    acuteMiOrIschemicStroke: false,
    acuteInfectionOrRheumatologic: false,
  },
  outputs: {
    totalScore: 4,
    formattedScore: '4 points',
    highRiskBand: true,
  },
  prose:
    'Age ≥70 (1 point) plus active cancer (3 points) gives a Padua score of 4 points in the high-risk band.',
} as const;
