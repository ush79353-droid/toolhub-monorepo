/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8 m fence material cost with cuboid footings',
  inputs: {
    lengthM: 8,
    postSpacingM: 2,
    heightM: 1.8,
    railsPerSection: 2,
    picketWidthM: 0.1,
    picketSpacingM: 0.02,
    footingShape: 'cuboid' as const,
    postWidthM: 0.15,
    postThicknessM: 0.15,
    postDiameterM: 0.15,
    pricePost: 1000,
    priceRail: 500,
    pricePicket: 100,
    priceConcrete: 8000,
  },
  outputs: {
    posts: 5,
    sections: 4,
    postLengthM: 2.7,
    rails: 8,
    pickets: 67,
    concreteVolumeM3: 0.81,
    costPosts: 5000,
    costRails: 4000,
    costPickets: 6700,
    costConcrete: 6480,
    totalCost: 22180,
    interpretation: 'Total material cost 22180 PKR.',
  },
  prose:
    'An 8 m fence with 2 m spacing costs 22180 PKR in materials (5 posts, 8 rails, 67 pickets, 0.81 m³ concrete).',
} as const;
