/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Decimal degrees to DMS',
  inputs: {
    activeInput: 'DMS' as const,
    decimalDegrees: 47.38666666666667,
  },
  outputs: {
    decimalDegrees: 47.38666666666667,
    dms: { sign: 1 as const, degrees: 47, minutes: 23, seconds: 12 },
    dmsLine: '47° 23′ 12″',
    ddLine: '47.3866666667°',
  },
  prose:
    '47.38666666666667° converts to 47° 23′ 12″ (DMS) and displays as 47.3866666667°.',
} as const;
