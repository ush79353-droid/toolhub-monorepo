/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4:1 ladder rule with 4 m reach and 1 m base',
  inputs: {
    reachM: 4,
    bottomM: 1,
    lengthM: null,
    angleDeg: null,
  },
  outputs: {
    reachM: 4,
    bottomM: 1,
    lengthM: 4.123106,
    angleDeg: 75.9638,
    fourToOneBottomM: 1,
    interpretation: 'α=76° · L=4.12 m (4:1 bottom ≈ 1 m).',
    sourceNote:
      'Omni ladder angle: α=atan(R/B); L=√(R²+B²). 4:1 rule targets ~76°.',
    disclaimer:
      'Educational geometry only — not a ladder safety certification. Follow manufacturer and OSHA/local rules.',
  },
  prose:
    'A ladder with 4 m reach and 1 m bottom distance has length 4.123106 m and ground angle 75.9638° (α=76° · L=4.12 m).',
} as const;
