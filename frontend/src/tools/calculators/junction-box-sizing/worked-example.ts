/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Omni angle pull box 28 × 16 in',
  inputs: {
    straightHorizontal: '2.5' as const,
    straightVertical: '' as const,
    left: {
      enabled: true,
      rowCount: 1 as const,
      rows: [
        {
          largest: '4' as const,
          additional: ['1.5', '1.5', '1', '', ''] as const,
        },
        {
          largest: '' as const,
          additional: ['', '', '', '', ''] as const,
        },
        {
          largest: '' as const,
          additional: ['', '', '', '', ''] as const,
        },
      ] as const,
    },
    right: {
      enabled: false,
      rowCount: 1 as const,
      rows: [
        {
          largest: '' as const,
          additional: ['', '', '', '', ''] as const,
        },
        {
          largest: '' as const,
          additional: ['', '', '', '', ''] as const,
        },
        {
          largest: '' as const,
          additional: ['', '', '', '', ''] as const,
        },
      ] as const,
    },
    top: {
      enabled: false,
      rowCount: 1 as const,
      rows: [
        {
          largest: '' as const,
          additional: ['', '', '', '', ''] as const,
        },
        {
          largest: '' as const,
          additional: ['', '', '', '', ''] as const,
        },
        {
          largest: '' as const,
          additional: ['', '', '', '', ''] as const,
        },
      ] as const,
    },
    bottom: {
      enabled: true,
      rowCount: 1 as const,
      rows: [
        {
          largest: '2' as const,
          additional: ['2', '2', '', '', ''] as const,
        },
        {
          largest: '' as const,
          additional: ['', '', '', '', ''] as const,
        },
        {
          largest: '' as const,
          additional: ['', '', '', '', ''] as const,
        },
      ] as const,
    },
  },
  outputs: {
    minLengthIn: 28,
    minHeightIn: 16,
    minLengthMm: 711.2,
    minHeightMm: 406.4,
    interpretation:
      'Minimum internal dimensions 28 in (W) × 16 in (H) per NEC 2020 314.28.',
  },
  prose:
    'With a 2½ in straight horizontal pull, left angle row 4+1½+1½+1, and bottom 2+2+2, the minimum junction box is 28 in × 16 in.',
} as const;
