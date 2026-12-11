/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Office virgin paper towels footprint',
  inputs: {
    needMode: 'office',
    systemId: 'paper_virgin',
    officeStaff: '20',
    staffTimes: '3',
    customers: '50',
    customerTimes: '1',
    workdays: '250',
    towelsPerDry: '2',
  },
  outputs: {
    systemName: 'Paper towels (virgin)',
    towelsPerDay: 220,
    towelsPerYear: 55000,
    carbonKgPerYear: 401.5,
    treesToAbsorb: 18.44,
    treesCutPerYear: 2.2,
  },
  prose:
    'An office with 20 staff drying 3 times and 50 customers drying once per day over 250 workdays using virgin paper towels (2 per dry) uses 220 towels/day (55,000/year), about 401.5 kg CO₂e/year, ~18.44 trees to absorb, and ~2.2 trees cut for paper.',
} as const;
