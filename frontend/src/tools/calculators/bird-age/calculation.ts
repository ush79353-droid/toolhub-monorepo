/**
 * Bird ↔ human age via lifespan proportion (Omni).
 * birdAge = humanAge × birdLifespan / humanLifespan
 * humanAge = birdAge × humanLifespan / birdLifespan
 * Default human expectancy 72.6 (UN 2019).
 * Source: https://www.omnicalculator.com/biology/bird-age
 */

import type { BirdAgeResult, BirdSpeciesId } from './types';

export const SOURCE_NOTE =
  'Omni bird age: proportion of species average lifespan to human expectancy (default 72.6 yrs, UN 2019).';

export const DISCLAIMER =
  'Rough equivalence only — maturity and care differ widely from human aging.';

export const DEFAULT_HUMAN_LIFESPAN = 72.6;

export const BIRD_SPECIES: readonly {
  id: BirdSpeciesId;
  label: string;
  lifespanAvg: number;
  lifespanRange: string;
}[] = [
  {
    id: 'parakeet',
    label: 'Parakeet (Budgie)',
    lifespanAvg: 7,
    lifespanRange: '5–10',
  },
  {
    id: 'cockatiel',
    label: 'Cockatiel',
    lifespanAvg: 20,
    lifespanRange: '16–25',
  },
  {
    id: 'lovebird',
    label: 'Lovebird',
    lifespanAvg: 15,
    lifespanRange: '10–20',
  },
  {
    id: 'zebra_finch',
    label: 'Zebra finch',
    lifespanAvg: 6,
    lifespanRange: '5–10',
  },
  { id: 'canary', label: 'Canary', lifespanAvg: 10, lifespanRange: '8–12' },
  {
    id: 'african_grey',
    label: 'African grey parrot',
    lifespanAvg: 45,
    lifespanRange: '40–60',
  },
  { id: 'conure', label: 'Conure', lifespanAvg: 15, lifespanRange: '10–30' },
];

export function birdLifespan(species: BirdSpeciesId): number {
  const row = BIRD_SPECIES.find((s) => s.id === species);
  if (!row) throw new Error('Unknown bird species.');
  return row.lifespanAvg;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateBirdAge(input: {
  species: BirdSpeciesId;
  birdAgeYears?: number | null;
  humanAgeYears?: number | null;
  humanLifespanYears?: number;
}): BirdAgeResult {
  const humanLifespan = input.humanLifespanYears ?? DEFAULT_HUMAN_LIFESPAN;
  if (!(humanLifespan > 0) || !Number.isFinite(humanLifespan)) {
    throw new Error('Human lifespan must be positive.');
  }
  const birdLs = birdLifespan(input.species);
  let birdAge = input.birdAgeYears ?? null;
  let humanAge = input.humanAgeYears ?? null;

  if (birdAge != null && humanAge == null) {
    if (!(birdAge >= 0) || !Number.isFinite(birdAge)) {
      throw new Error('Bird age must be a non-negative number.');
    }
    humanAge = (birdAge * humanLifespan) / birdLs;
  } else if (humanAge != null && birdAge == null) {
    if (!(humanAge >= 0) || !Number.isFinite(humanAge)) {
      throw new Error('Human age must be a non-negative number.');
    }
    birdAge = (humanAge * birdLs) / humanLifespan;
  } else if (birdAge != null && humanAge != null) {
    // Prefer bird age as driver when both present.
    if (!(birdAge >= 0) || !Number.isFinite(birdAge)) {
      throw new Error('Bird age must be a non-negative number.');
    }
    humanAge = (birdAge * humanLifespan) / birdLs;
  } else {
    throw new Error('Enter bird age or human age.');
  }

  return {
    birdAgeYears: round(birdAge!, 6),
    humanAgeYears: round(humanAge!, 6),
    birdLifespanYears: birdLs,
    humanLifespanYears: humanLifespan,
    interpretation: `${round(birdAge!, 2)} bird years ≈ ${round(humanAge!, 2)} human years (avg lifespan ${birdLs} yrs).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
