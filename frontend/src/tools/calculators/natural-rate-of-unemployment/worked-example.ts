/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2M frictional + 3M structural in a 100M labor force',
  inputs: {
    frictional: 2,
    frictionalUnit: 'million' as const,
    structural: 3,
    structuralUnit: 'million' as const,
    laborForce: 100,
    laborForceUnit: 'million' as const,
  },
  outputs: {
    frictionalPeople: 2000000,
    structuralPeople: 3000000,
    laborForcePeople: 100000000,
    rate: 5,
  },
  prose:
    'With 2 million frictional and 3 million structural unemployed in a labor force of 100 million, the natural rate of unemployment is 5%.',
} as const;
