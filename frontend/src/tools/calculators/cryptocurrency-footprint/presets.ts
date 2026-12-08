/** Krause & Tolaymat snapshot tables used by Omni (2018 / 2021). */

export type FootprintMode = 'energy' | 'carbon' | 'climate';
export type SnapshotYear = 2018 | 2021;

export const MODES: { id: FootprintMode; name: string }[] = [
  { id: 'energy', name: 'energy footprint' },
  { id: 'carbon', name: 'carbon (CO₂) footprint' },
  { id: 'climate', name: 'climate footprint' },
];

export const MINERS = [
  {
    id: 'btc',
    name: 'Bitcoin (BTC)',
    network: 'Bitcoin network',
    hr2018: 3.15305966e19,
    hr2021: 1.69e20,
    pe2018: 1.5e-10,
    pe2021: 6.71e-11,
    r2018: 12.5,
    r2021: 6.25,
    ep2018: 6404,
    ep2021: 67562,
    tb2018: 10.2,
    tb2021: 9.8,
  },
  {
    id: 'eth',
    name: 'Ethereum (ETH)',
    network: 'Ethereum network',
    hr2018: 2.8785e14,
    hr2021: 8.28e17,
    pe2018: 4.7e-6,
    pe2021: 1.48e-6,
    r2018: 3,
    r2021: 2,
    ep2018: 455,
    ep2021: 4810.97,
    tb2018: 0.238,
    tb2021: 0.233,
  },
  {
    id: 'ltc',
    name: 'Litecoin (LTC)',
    network: 'Litecoin network',
    hr2018: 3.0482e14,
    hr2021: 3.07e14,
    pe2018: 1.6e-6,
    pe2021: 1.22e-6,
    r2018: 25,
    r2021: 12.5,
    ep2018: 81.37,
    ep2021: 261.69,
    tb2018: 2.31,
    tb2021: 2.367,
  },
  {
    id: 'xmr',
    name: 'Monero (XMR)',
    network: 'Monero network',
    hr2018: 4.46e8,
    hr2021: 2.93e9,
    pe2018: 0.15,
    pe2021: 0.167,
    r2018: 4.27,
    r2021: 1.16,
    ep2018: 131.01,
    ep2021: 271.1,
    tb2018: 2.04,
    tb2021: 2.0167,
  },
] as const;

export type MinerId = (typeof MINERS)[number]['id'];

export const METALS = [
  {
    id: 'copper',
    name: 'Copper',
    a2018: 22.2,
    a2021: 22.2,
    b2018: 6.23,
    b2021: 6.23,
    yearly2018: 75_000_000,
    yearly2021: 75_000_000,
    co2kg2018: 3.83,
    co2kg2021: 3.83,
  },
  {
    id: 'aluminum',
    name: 'Aluminum',
    a2018: 238,
    a2021: 238,
    b2018: 2.17,
    b2021: 2.17,
    yearly2018: 1_400_000,
    yearly2021: 1_400_000,
    co2kg2018: 11.89,
    co2kg2021: 11.89,
  },
  {
    id: 'gold',
    name: 'Gold',
    a2018: 215343,
    a2021: 215343,
    b2018: 40510,
    b2021: 40510,
    yearly2018: 753_000_000,
    yearly2021: 753_000_000,
    co2kg2018: 11500,
    co2kg2021: 11500,
  },
  {
    id: 'pgm',
    name: 'Platinum group metals',
    a2018: 141485,
    a2021: 141485,
    b2018: 24679,
    b2021: 24679,
    yearly2018: 38_000_000,
    yearly2021: 38_000_000,
    co2kg2018: 51000,
    co2kg2021: 51000,
  },
] as const;

export type MetalId = (typeof METALS)[number]['id'];

export const REGIONS = [
  {
    id: 'global',
    name: 'Global',
    y2018: 0.475,
    y2021: 0.475,
    scc2018: 417,
    scc2021: 417,
  },
  {
    id: 'australia',
    name: 'Australia',
    y2018: 0.872,
    y2021: 0.872,
    scc2018: 5.4,
    scc2021: 5.4,
  },
  {
    id: 'china',
    name: 'China',
    y2018: 0.847,
    y2021: 0.847,
    scc2018: 24.1,
    scc2021: 24.1,
  },
  {
    id: 'india',
    name: 'India',
    y2018: 0.914,
    y2021: 0.914,
    scc2018: 85.4,
    scc2021: 85.4,
  },
  {
    id: 'us',
    name: 'United States',
    y2018: 0.568,
    y2021: 0.568,
    scc2018: 47.8,
    scc2021: 47.8,
  },
] as const;

export type RegionId = (typeof REGIONS)[number]['id'];

/** Average household continuous draw (kW) used by Omni for “hours of power”. */
export const HOUSEHOLD_KW = 1.2;

/** MJ → kWh */
export const MJ_PER_KWH = 3.6;
