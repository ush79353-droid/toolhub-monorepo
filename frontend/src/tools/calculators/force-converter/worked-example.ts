/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 newton across common force units',
  inputs: {
    newtons: 1,
    units: ['N', 'kN', 'dyn', 'lbf', 'gf', 'kgf', 'tf'] as const,
  },
  outputs: {
    newtons: 1,
    values: [
      1,
      0.001,
      99999.99999999999,
      0.2248089430997105,
      101.97162129779282,
      0.10197162129779283,
      0.00010197162129779283,
    ] as const,
    displays: [
      '1',
      '0.001',
      '100000',
      '0.22480894309971',
      '101.971621297793',
      '0.10197162129779',
      '0.0001019716213',
    ] as const,
  },
  prose:
    '1 N equals 0.001 kN, 100000 dyn, 0.22480894309971 lbf, 101.971621297793 gf, 0.10197162129779 kgf, and 0.0001019716213 tf.',
} as const;
