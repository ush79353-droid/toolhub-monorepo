/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Maximum intact BIMS score',
  inputs: {
    wordsRepeated: 3,
    yearOrientation: 3,
    monthOrientation: 2,
    dayOfWeekOrientation: 1,
    recallSock: 2,
    recallBlue: 2,
    recallBed: 2,
  },
  outputs: {
    total: 15,
    totalDisplay: '15',
    band: 'intact',
    bandLabel: 'Intact cognitive response',
    interpretationSentence:
      'According to the score of 15 points, the patient has intact cognitive response.',
  },
  prose:
    'With all BIMS items at maximum (words 3, year 3, month 2, day 1, recall 2+2+2), the total is 15 (intact cognitive response).',
} as const;
