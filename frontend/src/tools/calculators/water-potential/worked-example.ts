/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Component potentials summing to Ψ',
  inputs: {
    osmoticBar: '-5',
    pressureBar: '2',
    gravitationalBar: '0.1',
    matricBar: '-1',
    humidityBar: '0',
    atmosphericBar: '0',
  },
  outputs: {
    totalBar: -3.9,
    interpretation: 'Ψ ≈ -3.9 bar (sum of component potentials).',
  },
  prose:
    'With osmotic −5 bar, pressure +2 bar, gravitational +0.1 bar, and matric −1 bar, total water potential Ψ is about −3.9 bar.',
} as const;