/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Heart-shaped face from equal forehead and cheeks',
  inputs: {
    sex: 'unset' as const,
    foreheadText: '13.5',
    foreheadUnit: 'cm' as const,
    cheeksText: '13.5',
    cheeksUnit: 'cm' as const,
    jawlineText: '11.5',
    jawlineUnit: 'cm' as const,
    faceLengthText: '19.5',
    faceLengthUnit: 'cm' as const,
    sharpness: 'somewhat' as const,
  },
  outputs: {
    foreheadCm: 13.5,
    cheeksCm: 13.5,
    jawlineCm: 11.5,
    faceLengthCm: 19.5,
    rLf: 1.444,
    formattedRLf: '1.444',
    widestZone: 'forehead' as const,
    shapeId: 'heart' as const,
    shapeLabel: 'Heart',
    matchedRule: 1,
    statusHeadline: 'Face shape: Heart',
  },
  prose:
    'With forehead 13.5 cm, cheeks 13.5 cm, jawline proxy 11.5 cm, and face length 19.5 cm (rLF ≈ 1.444), the Omega heuristic matches Heart (rule 1).',
} as const;
