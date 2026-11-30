/**
 * Lost Socks Calculator — input parsing and validation.
 */

import {
  calculateLostSocksResults,
  calculateWeeklySocksWashed,
} from './calculation';
import type {
  LaundryAttitude,
  LaundryFrequencyUnit,
  LostSocksFieldErrors,
  LostSocksInput,
  LostSocksResult,
  PrecautionLevel,
  ReplacementStrategy,
} from './types';

const ATTITUDES: LaundryAttitude[] = [
  'love',
  'like',
  'neutral',
  'dislike',
  'hate',
];
const PRECAUTIONS: PrecautionLevel[] = [
  'none',
  'basic',
  'moderate',
  'careful',
  'maximum',
];
const FREQUENCIES: LaundryFrequencyUnit[] = ['week', 'month'];
const STRATEGIES: ReplacementStrategy[] = [
  'individual-socks',
  'complete-pairs',
  'estimated-value',
];

const MAX_PEOPLE = 50;
const MAX_WASH_TYPES = 30;
const MAX_WASHES = 200;
const MAX_SOCKS_WEEK = 5000;
const MAX_SOCKS_DAY = 20;
const MAX_PRICE = 1_000_000;
const MAX_SOCKS_PER_PAIR = 20;

export function parseOptionalNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function isPositiveInteger(n: number): boolean {
  return Number.isInteger(n) && n >= 1;
}

export function isNonNegativeFinite(n: number): boolean {
  return Number.isFinite(n) && n >= 0;
}

export function parseLostSocksInput(input: LostSocksInput): {
  ok: boolean;
  errors: LostSocksFieldErrors;
  values: {
    people: number;
    precautionLevel: PrecautionLevel;
    washTypes: number;
    numberOfWashes: number;
    washFrequencyUnit: LaundryFrequencyUnit;
    laundryAttitude: LaundryAttitude;
    socksWashedPerWeek: number;
    averagePairPrice: number | null;
    socksPerPair: number;
    replacementStrategy: ReplacementStrategy;
  } | null;
} {
  const errors: LostSocksFieldErrors = {};

  if (!PRECAUTIONS.includes(input.precautionLevel)) {
    errors.form = 'Unsupported precautions value.';
  }
  if (!ATTITUDES.includes(input.laundryAttitude)) {
    errors.form = 'Unsupported laundry attitude.';
  }
  if (!FREQUENCIES.includes(input.washFrequencyUnit)) {
    errors.form = 'Unsupported wash frequency unit.';
  }
  if (!STRATEGIES.includes(input.replacementStrategy)) {
    errors.form = 'Unsupported replacement strategy.';
  }

  const people = parseOptionalNumber(input.peopleInHousehold);
  if (people == null) {
    errors.peopleInHousehold = 'Enter household size.';
  } else if (!isPositiveInteger(people)) {
    errors.peopleInHousehold = 'Use a whole number of at least 1.';
  } else if (people > MAX_PEOPLE) {
    errors.peopleInHousehold = `Use at most ${MAX_PEOPLE} people.`;
  }

  const washTypes = parseOptionalNumber(input.washTypes);
  if (washTypes == null) {
    errors.washTypes = 'Enter number of wash types.';
  } else if (!isPositiveInteger(washTypes)) {
    errors.washTypes = 'Use a whole number of at least 1.';
  } else if (washTypes > MAX_WASH_TYPES) {
    errors.washTypes = `Use at most ${MAX_WASH_TYPES} wash types.`;
  }

  const numberOfWashes = parseOptionalNumber(input.numberOfWashes);
  if (numberOfWashes == null) {
    errors.numberOfWashes = 'Enter number of washes.';
  } else if (!isNonNegativeFinite(numberOfWashes)) {
    errors.numberOfWashes = 'Wash count cannot be negative.';
  } else if (numberOfWashes > MAX_WASHES) {
    errors.numberOfWashes = `Use at most ${MAX_WASHES} washes.`;
  }

  let socksPerDay: number | null = null;
  if (input.autoEstimateSocks) {
    socksPerDay = parseOptionalNumber(input.socksPerPersonPerDay);
    if (socksPerDay == null) {
      errors.socksPerPersonPerDay = 'Enter socks worn per person per day.';
    } else if (!isNonNegativeFinite(socksPerDay) || socksPerDay === 0) {
      errors.socksPerPersonPerDay = 'Use a positive number.';
    } else if (socksPerDay > MAX_SOCKS_DAY) {
      errors.socksPerPersonPerDay = `Use at most ${MAX_SOCKS_DAY} socks/day.`;
    }
  }

  let socksWashedPerWeek: number | null = null;
  if (input.autoEstimateSocks && people != null && socksPerDay != null) {
    socksWashedPerWeek = calculateWeeklySocksWashed(people, socksPerDay);
  } else {
    socksWashedPerWeek = parseOptionalNumber(input.socksWashedPerWeek);
    if (socksWashedPerWeek == null) {
      errors.socksWashedPerWeek = 'Enter total socks washed per week.';
    } else if (!isNonNegativeFinite(socksWashedPerWeek)) {
      errors.socksWashedPerWeek = 'Socks washed cannot be negative.';
    } else if (socksWashedPerWeek > MAX_SOCKS_WEEK) {
      errors.socksWashedPerWeek = `Use at most ${MAX_SOCKS_WEEK} socks/week.`;
    }
  }

  let averagePairPrice: number | null = null;
  let socksPerPair = 2;
  if (input.showMoney) {
    averagePairPrice = parseOptionalNumber(input.averagePairPrice);
    if (averagePairPrice == null) {
      errors.averagePairPrice = 'Enter average price per pair.';
    } else if (!isNonNegativeFinite(averagePairPrice)) {
      errors.averagePairPrice = 'Price cannot be negative.';
    } else if (averagePairPrice > MAX_PRICE) {
      errors.averagePairPrice = 'Price is too large.';
    }

    const spp = parseOptionalNumber(input.socksPerPair);
    if (spp == null) {
      errors.socksPerPair = 'Enter socks per purchased pair.';
    } else if (!isPositiveInteger(spp)) {
      errors.socksPerPair = 'Use a whole number of at least 1.';
    } else if (spp > MAX_SOCKS_PER_PAIR) {
      errors.socksPerPair = `Use at most ${MAX_SOCKS_PER_PAIR}.`;
    } else {
      socksPerPair = spp;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, values: null };
  }

  return {
    ok: true,
    errors: {},
    values: {
      people: people!,
      precautionLevel: input.precautionLevel,
      washTypes: washTypes!,
      numberOfWashes: numberOfWashes!,
      washFrequencyUnit: input.washFrequencyUnit,
      laundryAttitude: input.laundryAttitude,
      socksWashedPerWeek: socksWashedPerWeek!,
      averagePairPrice: input.showMoney ? averagePairPrice : null,
      socksPerPair,
      replacementStrategy: input.replacementStrategy,
    },
  };
}

export function validateLostSocksInputs(input: LostSocksInput): {
  errors: LostSocksFieldErrors;
  result: LostSocksResult | null;
} {
  const parsed = parseLostSocksInput(input);
  if (!parsed.ok || !parsed.values) {
    return { errors: parsed.errors, result: null };
  }
  const v = parsed.values;
  const result = calculateLostSocksResults({
    people: v.people,
    precautionLevel: v.precautionLevel,
    washTypes: v.washTypes,
    numberOfWashes: v.numberOfWashes,
    washFrequencyUnit: v.washFrequencyUnit,
    laundryAttitude: v.laundryAttitude,
    socksWashedPerWeek: v.socksWashedPerWeek,
    averagePairPrice: v.averagePairPrice,
    socksPerPair: v.socksPerPair,
    replacementStrategy: v.replacementStrategy,
  });
  return { errors: {}, result };
}
