/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 of each UK circulating coin',
  inputs: {
    oneP: '100',
    twoP: '100',
    fiveP: '100',
    tenP: '100',
    twentyP: '100',
    fiftyP: '100',
    onePound: '100',
    twoPound: '100',
    weightUnit: 'g',
  },
  outputs: {
    totalGrams: 5418,
    totalKilograms: 5.418,
    totalCoins: 800,
    formattedDisplayWeight: '5,418 g',
    formattedFaceValue: '£388.00',
  },
  prose:
    'One hundred of each 1p–£2 coin (800 coins) weighs 5,418 g (5.418 kg) with face value £388.00.',
} as const;