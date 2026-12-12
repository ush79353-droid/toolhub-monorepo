/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age 65–74 with history and tachycardia',
  inputs: {
    ageBand: 'age65to74' as const,
    diabetesHypertensionOrAngina: true,
    heartRateOver100: true,
    sbpUnder100: false,
    timeToTreatmentOver4h: false,
    weightUnder67kg: false,
    killipClassIiToIv: 'no' as const,
    anteriorStElevationOrLbbb: 'no' as const,
  },
  outputs: {
    totalScore: 5,
    formattedScore: '5',
    mortality30DayPercent: 12.4,
    formattedMortality: '12.4%',
    breakdown: {
      agePoints: 2,
      historyPoints: 1,
      heartRatePoints: 2,
      sbpPoints: 0,
      delayPoints: 0,
      weightPoints: 0,
      killipPoints: 0,
      anteriorOrLbbbPoints: 0,
    },
  },
  prose:
    'A STEMI patient aged 65–74 with diabetes/hypertension/angina history and heart rate over 100 bpm scores 5 points on TIMI STEMI (educational 30-day mortality band 12.4%).',
} as const;
