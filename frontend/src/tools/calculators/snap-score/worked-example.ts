/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All 26 SNAP items rated quite a bit (2)',
  inputs: {
    inattention1: 2,
    inattention2: 2,
    inattention3: 2,
    inattention4: 2,
    inattention5: 2,
    inattention6: 2,
    inattention7: 2,
    inattention8: 2,
    inattention9: 2,
    hyperactivity1: 2,
    hyperactivity2: 2,
    hyperactivity3: 2,
    hyperactivity4: 2,
    hyperactivity5: 2,
    hyperactivity6: 2,
    hyperactivity7: 2,
    hyperactivity8: 2,
    hyperactivity9: 2,
    opposition1: 2,
    opposition2: 2,
    opposition3: 2,
    opposition4: 2,
    opposition5: 2,
    opposition6: 2,
    opposition7: 2,
    opposition8: 2,
  },
  outputs: {
    inattentionTotal: 18,
    inattentionSeverityBand: 'moderate',
    hyperactivityTotal: 18,
    hyperactivitySeverityBand: 'moderate',
    oppositionTotal: 16,
    oppositionSeverityBand: 'moderate',
    combinedAdhdTotal: 36,
    combinedAdhdSeverityBand: 'moderate',
    combinedAdhdFormattedTotal: '36',
    inattentionCountMeetsThreshold: true,
    hyperactivityCountMeetsThreshold: true,
    oddCountMeetsThreshold: true,
  },
  prose:
    'Rating every SNAP-IV item “quite a bit” (2) yields inattention 18, hyperactivity 18, opposition 16, and a combined ADHD total of 36 — all moderate — with teaching screens met for ADHD and ODD.',
} as const;
