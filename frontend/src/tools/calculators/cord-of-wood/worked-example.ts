/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One full cord stack',
  inputs: {
    stacks: [{ id: 'a', lengthFt: 8, heightFt: 4, widthFt: 4 }],
    referenceLogLengthIn: 16,
    cost: null,
    weightPerCordLb: null,
    woodType: 'oak' as const,
    energy: null,
  },
  outputs: {
    totalVolumeFt3: 128,
    totalVolumeM3: 3.624556363776,
    fullCords: 1,
    fullCordPercentage: 100,
    faceCords: 3,
    faceCordPercentage: 300,
    referenceFaceCordVolumeFt3: 42.666666666666664,
  },
  prose:
    'An 8 × 4 × 4 ft stack is 128 ft³ (about 3.6246 m³), equal to 1 full cord (100%) or 3 face cords at a 16 in reference log length.',
} as const;
