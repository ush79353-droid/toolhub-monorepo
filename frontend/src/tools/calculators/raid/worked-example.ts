/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'RAID 0 with four 2 TB disks',
  inputs: {
    level: 'raid0' as const,
    disks: 4,
    diskCapacityBytes: 2000000000000,
  },
  outputs: {
    usableBytes: 8000000000000,
    redundantBytes: 0,
    efficiencyPct: 100,
    guaranteedFailures: 0,
  },
  prose:
    'A RAID 0 array of 4 disks at 2 TB each provides 8 TB usable capacity at 100% efficiency with no fault tolerance.',
} as const;
