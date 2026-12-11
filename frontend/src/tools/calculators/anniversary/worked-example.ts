/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'First wedding anniversary on the day',
  inputs: {
    anniversaryIso: '2020-06-15',
    asOfIso: '2021-06-15',
    anniversaryType: 'wedding' as const,
    isWeddingDate: true,
  },
  outputs: {
    yearsCompleted: 1,
    monthsCompleted: 0,
    daysCompleted: 0,
    currentAnniversaryNumber: 1,
    isTodayAnniversary: true,
    nextAnniversaryNumber: 1,
    daysUntilNextAnniversary: 0,
    statusMessage:
      'Happy Anniversary! Today marks your 1st wedding anniversary.',
    traditionalGiftNext: 'Paper',
    modernGiftNext: 'Clocks',
  },
  prose:
    'A wedding dated June 15, 2020 reaches its 1st anniversary on June 15, 2021, with traditional gift Paper and modern gift Clocks.',
} as const;
