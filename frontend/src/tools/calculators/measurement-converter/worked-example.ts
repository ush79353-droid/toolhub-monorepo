/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert meters to kilometers',
  inputs: {
    dimension: 'length' as const,
    fromUnit: 'm',
    toUnit: 'km',
    value: 1500,
    activeField: 'input' as const,
    precision: 'auto' as const,
  },
  outputs: {
    dimension: 'length' as const,
    fromUnit: 'm',
    toUnit: 'km',
    inputValue: 1500,
    outputValue: 1.5,
    factorFromToOne: 0.001,
    factorToFromOne: 1000,
    formattedInput: '1500',
    formattedOutput: '1.5',
    explanation: '1 m = 0.001 km',
  },
  prose:
    '1,500 meters equals 1.5 kilometers (1 m = 0.001 km).',
} as const;
