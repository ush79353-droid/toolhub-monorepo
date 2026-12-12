/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '7.5 in ET45 to 8.5 in ET35',
  inputs: {
    currentWidth: 7.5,
    currentWidthUnit: 'in' as const,
    currentOffset: 45,
    currentOffsetUnit: 'mm' as const,
    newWidth: 8.5,
    newWidthUnit: 'in' as const,
    newOffset: 35,
    newOffsetUnit: 'mm' as const,
  },
  outputs: {
    clearanceChangeMm: -2.7,
    positionChangeMm: 22.7,
    clearanceDisplay: '−2.7 mm',
    positionDisplay: '+22.7 mm',
  },
  prose:
    'Switching from 7.5 in ET45 to 8.5 in ET35 changes inner clearance by −2.7 mm and outer position by +22.7 mm relative to the hub-mounting plane.',
} as const;