import type {
  ReducePlasticItemId,
  ReduceYourPlasticInput,
  ReduceYourPlasticResult,
} from './types';

export const LIFETIME_YEARS = 75;
const DAYS_PER_YEAR = 365.25;

/** Same Omni grams as Plastic Footprint. */
export const ITEM_META: Record<
  ReducePlasticItemId,
  { grams: number; period: 'week' | 'month' | 'halfYear' | 'year' | 'kgYear' }
> = {
  petBottles: { grams: 36, period: 'week' },
  bags: { grams: 8, period: 'week' },
  yogurt: { grams: 15, period: 'week' },
  foodWrappers: { grams: 15, period: 'week' },
  cottonSwabs: { grams: 1, period: 'week' },
  detergent: { grams: 120, period: 'halfYear' },
  bathBottles: { grams: 80, period: 'halfYear' },
  refill: { grams: 17, period: 'halfYear' },
  toothbrush: { grams: 20, period: 'year' },
  toothpaste: { grams: 15, period: 'year' },
  takeAwayBox: { grams: 32, period: 'week' },
  takeAwayCup: { grams: 20, period: 'week' },
  straws: { grams: 0.5, period: 'month' },
  cutlery: { grams: 4, period: 'month' },
  plates: { grams: 24, period: 'month' },
  other: { grams: 0, period: 'kgYear' },
};

const DISCLAIMER =
  'Uses Omni average item masses. Only enabled items count. Results are habit-change estimates, not a full inventory.';

function toPerDay(
  count: number,
  period: (typeof ITEM_META)[ReducePlasticItemId]['period'],
): number {
  switch (period) {
    case 'week':
      return count / 7;
    case 'month':
      return (count * 12) / DAYS_PER_YEAR;
    case 'halfYear':
      return (count * 2) / DAYS_PER_YEAR;
    case 'year':
      return count / DAYS_PER_YEAR;
    case 'kgYear':
      return 0;
  }
}

function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

function footprintKg(
  input: ReduceYourPlasticInput,
  which: 'current' | 'goal',
): number {
  let dailyGramRate = 0;
  let otherKg = 0;

  for (const id of Object.keys(ITEM_META) as ReducePlasticItemId[]) {
    const state = input[id];
    if (!state.enabled) continue;
    const raw = which === 'current' ? state.current : state.goal;
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 0) continue;
    const meta = ITEM_META[id];
    if (meta.period === 'kgYear') {
      otherKg += n;
    } else {
      dailyGramRate += toPerDay(n, meta.period) * meta.grams;
    }
  }

  return (DAYS_PER_YEAR * dailyGramRate + otherKg * 1000) / 1000;
}

export function calculateReduceYourPlastic(
  input: ReduceYourPlasticInput,
): ReduceYourPlasticResult | null {
  const anyEnabled = (
    Object.keys(ITEM_META) as ReducePlasticItemId[]
  ).some((id) => input[id].enabled);
  if (!anyEnabled) return null;

  const beforeKgPerYear = footprintKg(input, 'current');
  const afterKgPerYear = footprintKg(input, 'goal');
  const savedKgPerYear = beforeKgPerYear - afterKgPerYear;

  return {
    beforeKgPerYear: round3(beforeKgPerYear),
    afterKgPerYear: round3(afterKgPerYear),
    savedKgPerYear: round3(savedKgPerYear),
    savedLifetimeKg: round3(savedKgPerYear * LIFETIME_YEARS),
    interpretation:
      savedKgPerYear >= 0
        ? `Saving about ${round3(savedKgPerYear)} kg/year (~${round3(savedKgPerYear * LIFETIME_YEARS)} kg over ${LIFETIME_YEARS} years).`
        : `Goal uses about ${round3(-savedKgPerYear)} kg/year more plastic than current habits.`,
    disclaimer: DISCLAIMER,
  };
}
