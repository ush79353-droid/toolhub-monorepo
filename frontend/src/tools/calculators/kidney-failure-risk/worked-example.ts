/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Tangri 2011 Table 4 patient A',
  inputs: {
    sex: 'male' as const,
    ageYears: '70',
    acrBand: '30to300' as const,
    egfr: '30',
    albuminValue: '3.5',
    albuminUnit: 'g_dl' as const,
    bicarbonateValue: '21',
    bicarbonateUnit: 'meq_l' as const,
    calciumValue: '9.0',
    calciumUnit: 'mg_dl' as const,
    phosphorusValue: '4.5',
    phosphorusUnit: 'mg_dl' as const,
    ageYearsNum: 70,
    egfrNum: 30,
    albuminGDl: 3.5,
    bicarbMeqL: 21,
    calciumMgDl: 9.0,
    phosphorusMgDl: 4.5,
  },
  outputs: {
    totalPoints: -27,
    breakdown: {
      agePoints: 6,
      sexPoints: -2,
      acrPoints: -14,
      egfrPoints: -15,
      albuminPoints: 2,
      bicarbonatePoints: -4,
      calciumPoints: 0,
      phosphorusPoints: 0,
    },
    fiveYearProbabilityLabel: '42.7%',
    formattedPoints: '-27',
    explanation:
      'Tangri 2011 categorical points total -27 pts. Published chart 5-year kidney-failure probability ≈ 42.7% (educational lookup — not continuous KFRE). More negative totals mean higher charted risk.',
  },
  prose:
    'A 70-year-old male with ACR 30–300 mg/g, eGFR 30, albumin 3.5 g/dL, bicarbonate 21 mEq/L, calcium 9.0 mg/dL, and phosphorus 4.5 mg/dL scores −27 points (≈42.7% 5-year chart probability).',
} as const;
