/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Full-frame 50mm f/2.8 at 2000 mm',
  inputs: {
    cocMm: 0.029,
    focalLengthMm: 50,
    aperture: 2.8,
    subjectDistanceMm: 2000,
    displayUnit: 'mm' as const,
  },
  outputs: {
    hyperfocalMm: 30838.1773399,
    nearLimitMm: 1881.0546875,
    farLimitMm: 2135.00332521,
    farIsInfinity: false,
    totalDofMm: 253.94863771,
    frontDofMm: 118.9453125,
    rearDofMm: 135.00332521,
    summaryText:
      'f=50 mm · N=2.8 · c=0.029 mm · s=2000 mm · H=30840 mm · Dn=1881 mm · Df=2135 mm',
    explanation:
      'Focused at 2000 mm with f/2.8 → near 1881 mm, far 2135 mm, total DoF 253.9 mm. Hyperfocal 30840 mm.',
  },
  prose:
    'A 50 mm lens at f/2.8 focused at 2000 mm with a 0.029 mm CoC has near limit 1881.0546875 mm, far limit 2135.00332521 mm, and total depth of field 253.94863771 mm (hyperfocal 30838.1773399 mm).',
} as const;
