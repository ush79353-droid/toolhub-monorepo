/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US female age 40 quitting after 20 pack-years',
  inputs: {
    countryCode: 'US',
    sex: 'female' as const,
    ageRaw: '40',
    cigarettesPerDayRaw: '20',
    yearsSmokedRaw: '20',
    quitDateIso: '2026-11-26',
  },
  outputs: {
    packYears: 20,
    lifeGainTotalYears: 9,
    countryLifeExpectancy: 81.4,
    heartRateDropIso: '2026-11-26',
    anxietyPeakIso: '2026-11-28',
    symptomsDiminishIso: '2026-12-09',
    symptomsDisappearIso: '2026-12-23',
    lungCancerHalfYear: 2036,
    heartDiseaseYear: 2041,
    pancreaticCancerYear: 2046,
    diabetesRiskYear: 2031,
    toothLossLowerYear: 2027,
    toothLossDropsYear: 2046,
  },
  prose:
    'A 40-year-old US woman with 20 pack-years who quits on 2026-11-26 gains about 9 years of life expectancy, with anxiety peaking 2026-11-28 and withdrawal symptoms gone by 2026-12-23.',
} as const;
