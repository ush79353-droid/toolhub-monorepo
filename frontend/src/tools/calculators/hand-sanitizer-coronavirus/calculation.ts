/**
 * Hand Sanitizer Calculator — Coronavirus (inventory planning).
 *
 * uses/person/day = outdoorBase × usageMultiplier
 * outdoorBase: home 2, few times/week 5, daily 10
 * usageMultiplier: small 0.75, moderate 1, extreme 1.75
 * mL/use = 3 (CDC ≥3 mL guidance used as planning constant)
 * need = people × days × uses/person/day × 3 mL
 * bottles = ceil(need / bottleMl); exact multiples tested
 * duration = availableMl / (people × uses/person/day × 3)
 */

import type {
  BottleSize,
  HandSanitizerInput,
  HandSanitizerResult,
  Outdoor,
  UsageLevel,
  VolumeUnit,
} from './types';

export const SOURCE_NOTE =
  'Inventory planning: uses/day = outdoor base (2/5/10) × usage factor (0.75/1/1.75); 3 mL per use. Educational COVID-era hygiene planning — not a clinical infection model.';

export const DISCLAIMER =
  'Educational inventory estimate only. Prefer soap and water when hands are dirty; use ≥60% alcohol sanitizer correctly when soap is unavailable.';

export const ML_PER_USE = 3;

export const OUTDOOR_BASE: Record<Outdoor, number> = {
  home: 2,
  fewTimes: 5,
  daily: 10,
};

export const USAGE_FACTOR: Record<UsageLevel, number> = {
  small: 0.75,
  moderate: 1,
  extreme: 1.75,
};

export const BOTTLE_ML: Record<BottleSize, number> = {
  '1oz': 29.6,
  '2oz': 59,
  '4oz': 118,
  '8oz': 237,
  '12oz': 355,
  '20oz': 591,
  '68oz': 2000,
};

export const BOTTLE_OPTIONS: { value: BottleSize; label: string }[] = [
  { value: '1oz', label: '1 fl oz / 29.6 mL' },
  { value: '2oz', label: 'Small (2 oz / 59 mL)' },
  { value: '4oz', label: '4 fl oz / 118 mL' },
  { value: '8oz', label: '8 fl oz / 237 mL' },
  { value: '12oz', label: '12 fl oz / 355 mL' },
  { value: '20oz', label: '20 fl oz / 591 mL' },
  { value: '68oz', label: '68 fl oz / 2 L' },
];

const ML_PER_US_FL_OZ = 29.5735295625;

export function toMl(volume: number, unit: VolumeUnit): number {
  return unit === 'mL' ? volume : volume * ML_PER_US_FL_OZ;
}

export function fromMl(ml: number, unit: VolumeUnit): number {
  return unit === 'mL' ? ml : ml / ML_PER_US_FL_OZ;
}

export function usesPerPersonPerDay(
  outdoor: Outdoor,
  usage: UsageLevel,
): number {
  return OUTDOOR_BASE[outdoor] * USAGE_FACTOR[usage];
}

export function calculateHandSanitizer(
  input: HandSanitizerInput,
  parsed: {
    people: number;
    days: number | null;
    availableMl: number | null;
  },
): HandSanitizerResult {
  const upd = usesPerPersonPerDay(input.outdoor, input.usage);
  const dailyMl = parsed.people * upd * ML_PER_USE;
  const zeroDemand = dailyMl <= 0;

  if (zeroDemand) {
    return {
      usesPerPersonPerDay: upd,
      needMl: input.mode === 'need' ? 0 : null,
      bottlesNeeded: input.mode === 'need' ? 0 : null,
      durationDays: input.mode === 'duration' ? null : null,
      zeroDemand: true,
      disclaimer: DISCLAIMER,
      sourceNote: SOURCE_NOTE,
    };
  }

  if (input.mode === 'need') {
    const days = parsed.days ?? 0;
    const needMl = days * dailyMl;
    const bottleMl = BOTTLE_ML[input.bottleSize];
    const bottlesNeeded = Math.ceil(needMl / bottleMl - 1e-9);
    return {
      usesPerPersonPerDay: upd,
      needMl: Math.round(needMl * 100) / 100,
      bottlesNeeded,
      durationDays: null,
      zeroDemand: false,
      disclaimer: DISCLAIMER,
      sourceNote: SOURCE_NOTE,
    };
  }

  const available = parsed.availableMl ?? 0;
  const durationDays = available / dailyMl;
  return {
    usesPerPersonPerDay: upd,
    needMl: null,
    bottlesNeeded: null,
    durationDays: Math.round(durationDays * 100) / 100,
    zeroDemand: false,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
