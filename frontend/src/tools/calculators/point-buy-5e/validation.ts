import { ABILITIES, getAbilityScoreCost, type AbilityId } from './abilities';
import { generatePointBuyResult } from './calculation';
import {
  bonusesFromRace,
  getRaceConfig,
  isRaceId,
  type RaceId,
} from './races';
import type {
  PointBuyFieldErrors,
  PointBuyInput,
  PointBuyResult,
} from './types';

const MAX_BUDGET = 100;
const OFFICIAL_MIN = 8;
const OFFICIAL_MAX = 15;

function parseIntField(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value: n, blank: false, invalid: false };
}

function bonusErrorKey(id: AbilityId): keyof PointBuyFieldErrors {
  switch (id) {
    case 'str':
      return 'bonusStr';
    case 'dex':
      return 'bonusDex';
    case 'con':
      return 'bonusCon';
    case 'int':
      return 'bonusInt';
    case 'wis':
      return 'bonusWis';
    case 'cha':
      return 'bonusCha';
  }
}

export function evaluatePointBuy(input: PointBuyInput): {
  errors: PointBuyFieldErrors;
  result: PointBuyResult | null;
} {
  const errors: PointBuyFieldErrors = {};

  if (!isRaceId(input.raceId)) {
    return {
      errors: { form: 'Please select a valid race.' },
      result: null,
    };
  }

  const budget = parseIntField(input.budget);
  if (budget.blank || budget.invalid || budget.value == null) {
    errors.budget = 'Please enter a point budget.';
  } else if (budget.value < 0) {
    errors.budget = 'Budget cannot be negative.';
  } else if (budget.value > MAX_BUDGET) {
    errors.budget = 'Budget is too large.';
  }

  const minScore = parseIntField(input.minScore);
  if (minScore.blank || minScore.invalid || minScore.value == null) {
    errors.minScore = 'Please enter the smallest score.';
  } else if (minScore.value < OFFICIAL_MIN || minScore.value > OFFICIAL_MAX) {
    errors.minScore = `Smallest score must be between ${OFFICIAL_MIN} and ${OFFICIAL_MAX}.`;
  }

  const maxScore = parseIntField(input.maxScore);
  if (maxScore.blank || maxScore.invalid || maxScore.value == null) {
    errors.maxScore = 'Please enter the largest score.';
  } else if (maxScore.value < OFFICIAL_MIN || maxScore.value > OFFICIAL_MAX) {
    errors.maxScore = `Largest score must be between ${OFFICIAL_MIN} and ${OFFICIAL_MAX}.`;
  }

  if (
    !errors.minScore &&
    !errors.maxScore &&
    minScore.value != null &&
    maxScore.value != null &&
    minScore.value > maxScore.value
  ) {
    errors.maxScore = 'Largest score must be ≥ smallest score.';
  }

  const scores = {} as Record<AbilityId, number>;
  for (const a of ABILITIES) {
    const parsed = parseIntField(input.scores[a.id]);
    if (parsed.blank || parsed.invalid || parsed.value == null) {
      errors[a.id] = `Enter ${a.label}.`;
      continue;
    }
    if (
      minScore.value != null &&
      maxScore.value != null &&
      !errors.minScore &&
      !errors.maxScore &&
      (parsed.value < minScore.value || parsed.value > maxScore.value)
    ) {
      errors[a.id] = `${a.label} must be between ${minScore.value} and ${maxScore.value}.`;
      continue;
    }
    if (getAbilityScoreCost(parsed.value) == null) {
      errors[a.id] = `${a.label} has no official point-buy cost (use 8–15).`;
      continue;
    }
    scores[a.id] = parsed.value;
  }

  const bonuses = {} as Record<AbilityId, number>;
  for (const a of ABILITIES) {
    const parsed = parseIntField(input.bonuses[a.id]);
    const key = bonusErrorKey(a.id);
    if (parsed.blank || parsed.invalid || parsed.value == null) {
      errors[key] = `Enter ${a.label} bonus.`;
      continue;
    }
    if (parsed.value < -5 || parsed.value > 10) {
      errors[key] = `${a.label} bonus is out of range.`;
      continue;
    }
    bonuses[a.id] = parsed.value;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generatePointBuyResult({
        budget: budget.value!,
        minScore: minScore.value!,
        maxScore: maxScore.value!,
        scores,
        bonuses,
        raceId: input.raceId,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate point buy.' },
      result: null,
    };
  }
}

export function applyRaceChange(
  input: PointBuyInput,
  raceId: RaceId
): PointBuyInput {
  const race = getRaceConfig(raceId);
  const bonuses = bonusesFromRace(raceId);
  const nextBonuses = { ...input.bonuses };
  for (const a of ABILITIES) {
    nextBonuses[a.id] = String(bonuses[a.id]);
  }
  return {
    ...input,
    raceId,
    bonuses: nextBonuses,
    // keep editable note via race config in UI
    ...(race ? {} : {}),
  };
}
