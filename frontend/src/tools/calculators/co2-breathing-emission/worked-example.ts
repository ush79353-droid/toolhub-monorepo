/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Office, one person, 8-hour stay',
  inputs: {
    roomTypeId: 'office',
    customAch: '',
    activityId: 'regular',
    population: '1',
    initialState: 'empty' as const,
    durationHours: '8',
    outdoorPercent: '0.04',
    lengthM: '5',
    widthM: '4',
    heightM: '3',
  },
  outputs: {
    floorAreaM2: 20,
    volumeM3: 60,
    ach: 6,
    maxRecommendedPeople: 5,
    crowded: false,
    concentrationMinFraction: 0.00022344444444444446,
    concentrationMaxFraction: 0.0003623333333333334,
    concentrationMinPercent: 0.0223,
    concentrationMaxPercent: 0.0362,
    concentrationMinPpm: 223,
    concentrationMaxPpm: 362,
    abovePel5000: false,
    interpretation:
      'Estimated CO₂ ≈ 223–362 ppm (0.0223–0.0362%), under the 5,000 ppm 8-hr permissible exposure limit. Fresh air breaks still help.',
    sourceNote:
      'Omni well-mixed room model with activity CO₂ emission rates (m³/h) and room-type air changes per hour.',
    disclaimer:
      'Educational indoor-air estimate only — not an occupational exposure assessment or medical advice. Ventilate occupied rooms; follow local indoor air guidance.',
  },
  prose:
    'One person in a 5×4×3 m office for 8 hours yields about 223–362 ppm CO₂ under the 5,000 ppm 8-hr limit.',
} as const;
