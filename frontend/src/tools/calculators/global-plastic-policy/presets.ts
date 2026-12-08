/** Omni Global Plastic Policy region fate table (Mt/year; ocean in tonnes). */

export const REGIONS = [
  {
    id: 'global',
    name: 'Global',
    recycled: 81.9,
    landfilled: 169,
    mismanaged: 145.5,
    incinerated: 173,
    oceanTonnes: 6_100_000,
  },
  {
    id: 'europe',
    name: 'Europe',
    recycled: 3.7,
    landfilled: 15,
    mismanaged: 2.4,
    incinerated: 12,
    oceanTonnes: 36_600,
  },
  {
    id: 'north-america',
    name: 'North America',
    recycled: 2.1,
    landfilled: 31,
    mismanaged: 8.4,
    incinerated: 8,
    oceanTonnes: 274_500,
  },
  {
    id: 'south-america',
    name: 'South America',
    recycled: 1.0,
    landfilled: 7.4,
    mismanaged: 4.5,
    incinerated: 5,
    oceanTonnes: 335_500,
  },
  {
    id: 'asia',
    name: 'Asia',
    recycled: 70.3,
    landfilled: 77.5,
    mismanaged: 71.3,
    incinerated: 147,
    oceanTonnes: 4_941_000,
  },
  {
    id: 'africa',
    name: 'Africa',
    recycled: 4.5,
    landfilled: 37.1,
    mismanaged: 41.2,
    incinerated: 0.8,
    oceanTonnes: 488_000,
  },
  {
    id: 'oceania',
    name: 'Oceania',
    recycled: 0.4,
    landfilled: 1.9,
    mismanaged: 17.6,
    incinerated: 0.3,
    oceanTonnes: 24_400,
  },
] as const;

export type RegionId = (typeof REGIONS)[number]['id'];

export type PolicyId = 'ban' | 'reduce' | 'recycle' | 'producer';

export const POLICIES: {
  id: PolicyId;
  name: string;
  /** Omni fraction of waste addressed by the policy lever. */
  wasteCut: number;
}[] = [
  { id: 'ban', name: 'Banning Policies', wasteCut: 0.6 },
  { id: 'reduce', name: 'Reduction Policies', wasteCut: 0.45 },
  { id: 'recycle', name: 'Recycling Policies', wasteCut: 0.45 },
  { id: 'producer', name: 'Producer Responsibility', wasteCut: 0.1 },
];

/** Omni: 0.75 t CO₂ per t plastic waste (reported via their Mt→kt path). */
export const CO2_T_PER_T_PLASTIC = 0.75;
