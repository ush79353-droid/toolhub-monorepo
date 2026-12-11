/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1024 kB to megabytes and mebibytes',
  inputs: {
    sourceText: '1024',
    sourceField: 'kilo' as const,
    kiloUnit: 'kB' as const,
  },
  outputs: {
    kilo: '1024',
    MiB: '0.9765625',
    MB: '1.024',
  },
  prose:
    '1024 kB equals 1.024 MB and 0.9765625 MiB.',
} as const;
