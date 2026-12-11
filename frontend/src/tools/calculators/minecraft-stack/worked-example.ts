/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One full stack of 64',
  inputs: {
    totalItems: 64,
    stackSize: 64,
  },
  outputs: {
    fullStacks: 1,
    remainingItems: 0,
    totalSlots: 1,
    totalCapacity: 64,
    unusedCapacity: 0,
    summaryText: '64 items @ 64/stack → 1 full + 0 leftover (1 slots)',
  },
  prose:
    '64 items at a stack size of 64 fill exactly 1 full stack (1 slot, no leftover).',
} as const;
