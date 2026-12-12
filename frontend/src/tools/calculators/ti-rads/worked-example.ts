/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Solid hypoechoic nodule scored as TR4',
  inputs: {
    composition: 'solid' as const,
    echogenicity: 'hypoechoic' as const,
    shape: 'wider' as const,
    margin: 'smooth' as const,
    foci: {
      noneOrCometTail: true,
      macrocalcifications: false,
      rimCalcifications: false,
      punctate: false,
    },
  },
  outputs: {
    totalPoints: 4,
    level: 'TR4' as const,
    levelLabel: 'TR4: Moderately suspicious',
    malignancyRisk: '5–20%',
    recommendation:
      'FNA if ≥ 1.5 cm; follow-up ultrasound if ≥ 1.0 cm (ACR chart).',
  },
  prose:
    'A solid, hypoechoic, wider-than-tall nodule with smooth margins and no suspicious foci scores 4 points (TR4: Moderately suspicious, 5–20% risk); ACR suggests FNA if ≥ 1.5 cm.',
} as const;
