/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Encode ABC to decimal ASCII',
  inputs: {
    text: 'ABC',
    base: 'decimal' as const,
    separator: 'space' as const,
    hexCase: 'upper' as const,
    hexPrefix: false,
    charset: 'ascii' as const,
  },
  outputs: {
    output: '65 66 67',
    rows: [
      {
        char: 'A',
        display: 'A',
        decimal: 65,
        binary: '01000001',
        octal: '101',
        hex: '41',
      },
      {
        char: 'B',
        display: 'B',
        decimal: 66,
        binary: '01000010',
        octal: '102',
        hex: '42',
      },
      {
        char: 'C',
        display: 'C',
        decimal: 67,
        binary: '01000011',
        octal: '103',
        hex: '43',
      },
    ],
  },
  prose:
    'The text ABC encodes to decimal ASCII codes 65 66 67 (A=65, B=66, C=67).',
} as const;
