/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Maximum SCORAD (all regions, max intensity and symptoms)',
  inputs: {
    regions: {
      headNeck: 100,
      upperLimbs: 100,
      anteriorTrunk: 100,
      back: 100,
      lowerLimbs: 100,
      genitals: 100,
    },
    intensities: [3, 3, 3, 3, 3, 3] as const,
    pruritus: 10,
    sleeplessness: 10,
  },
  outputs: {
    scorad: 103,
    areaA: 100,
    intensityB: 18,
    symptomsC: 20,
    severity: 'severe' as const,
    severityLabel: 'severe form of atopic dermatitis',
    formulaNote:
      'SCORAD = A/5 + 7B/2 + C. A from rule-of-nines regional %×weights (no double-counting). B = six 0–3 signs. C = pruritus + sleeplessness (0–10). Max 103.',
    disclaimer:
      'Educational eczema severity index for clinicians — not a diagnosis or treatment plan.',
  },
  prose:
    'With 100% involvement of every region, all six intensity signs at 3, and pruritus plus sleeplessness at 10 each, SCORAD is 103 (severe form of atopic dermatitis).',
} as const;
