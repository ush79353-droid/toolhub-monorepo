/**
 * Exclusive Pumping Calculator.
 *
 * Panel A — unknown intake: educational mL/kg/day × weight (same age-band
 * table as Baby's Milk Intake), then per-feed = daily / feed count.
 *
 * Panel B — known intake / stash timeline (verified reserve convention):
 *   C_eff = consumed + buffer (0 | 1 | 2 US fl oz/day)
 *   D = (targetAgeMos − currentAgeMos) × (365.25/12) days
 *   volumeNeeded = D × C_eff
 *   stillNeeded = volumeNeeded − startingStash   (desired end reserve = 0;
 *     buffer is applied to daily C as in the reference UI)
 *   pumpingDays = max(0, stillNeeded / dailyPumped) when dailyPumped > 0
 *   Daily surplus = pumped − consumed (reported separately; duration uses
 *   daily pumped per the bridge-stash convention, not surplus).
 *
 * US fl oz ↔ mL: 1 US fl oz = 29.5735295625 mL.
 */

import type {
  BufferOption,
  ExclusivePumpingInput,
  ExclusivePumpingResult,
  MilkAgeBand,
  VolumeUnit,
  WeightUnit,
} from './types';

export const SOURCE_NOTE =
  'Intake panel: age-band mL/kg/day table (Newborn 60 … 9–12 mo 90). Stash panel: bridge volume = horizonDays × (consumed + buffer); pumping days = max(0, (volume − stash) / daily pumped). Educational only.';

export const DISCLAIMER =
  'Approximate educational planning aid — not medical or lactation advice. Feed responsively and consult a pediatrician or lactation consultant.';

export const ML_PER_US_FL_OZ = 29.5735295625;
export const DAYS_PER_MONTH = 365.25 / 12;

export const RATE_BY_BAND: Record<MilkAgeBand, number> = {
  newborn: 60,
  under1month: 180,
  months1to3: 150,
  months3to6: 120,
  months6to9: 100,
  months9to12: 90,
};

export function weightToKg(weight: number, unit: WeightUnit): number {
  return unit === 'kg' ? weight : weight * 0.45359237;
}

export function toFlOz(volume: number, unit: VolumeUnit): number {
  return unit === 'fl_oz' ? volume : volume / ML_PER_US_FL_OZ;
}

export function fromFlOz(flOz: number, unit: VolumeUnit): number {
  return unit === 'fl_oz' ? flOz : flOz * ML_PER_US_FL_OZ;
}

export function bufferFlOzPerDay(buffer: BufferOption): number {
  if (buffer === '1oz') return 1;
  if (buffer === '2oz') return 2;
  return 0;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function calculateExclusivePumping(
  input: ExclusivePumpingInput,
  parsed: {
    weightKg: number | null;
    feedings: number | null;
    pumpedFlOz: number | null;
    consumedFlOz: number | null;
    ageNowMos: number | null;
    ageTargetMos: number | null;
    stashFlOz: number;
  },
): ExclusivePumpingResult {
  let estimatedDailyMl: number | null = null;
  let estimatedPerFeedMl: number | null = null;
  let estimatedDailyFlOz: number | null = null;
  let estimatedPerFeedFlOz: number | null = null;

  if (parsed.weightKg != null && parsed.weightKg > 0) {
    const rate = RATE_BY_BAND[input.ageBand];
    estimatedDailyMl = round2(rate * parsed.weightKg);
    estimatedDailyFlOz = round2(estimatedDailyMl / ML_PER_US_FL_OZ);
    if (parsed.feedings != null && parsed.feedings > 0) {
      estimatedPerFeedMl = round2(estimatedDailyMl / parsed.feedings);
      estimatedPerFeedFlOz = round2(estimatedPerFeedMl / ML_PER_US_FL_OZ);
    }
  }

  let dailySurplusFlOz: number | null = null;
  let volumeNeededFlOz: number | null = null;
  let volumeStillNeededFlOz: number | null = null;
  let pumpingDays: number | null = null;
  let horizonDays: number | null = null;
  let stashSufficient = false;
  let zeroPumping = false;
  let deficitNote: string | null = null;

  const hasKnown =
    parsed.pumpedFlOz != null &&
    parsed.consumedFlOz != null &&
    parsed.ageNowMos != null &&
    parsed.ageTargetMos != null;

  if (hasKnown) {
    const P = parsed.pumpedFlOz!;
    const C = parsed.consumedFlOz!;
    const Ceff = C + bufferFlOzPerDay(input.buffer);
    dailySurplusFlOz = round2(P - C);

    if (P < C) {
      deficitNote =
        'Daily pumped is less than daily consumed (negative surplus). Stash will not grow while feeding from fresh milk alone.';
    }

    horizonDays = (parsed.ageTargetMos! - parsed.ageNowMos!) * DAYS_PER_MONTH;
    if (horizonDays < 0) {
      horizonDays = null;
    } else {
      // Desired end reserve = 0; buffer is on daily C (reference UI).
      volumeNeededFlOz = round2(horizonDays * Ceff);
      const still = volumeNeededFlOz - parsed.stashFlOz;
      volumeStillNeededFlOz = round2(still);
      stashSufficient = still <= 0;

      if (P === 0) {
        zeroPumping = true;
        pumpingDays = stashSufficient ? 0 : null;
      } else if (stashSufficient) {
        pumpingDays = 0;
      } else {
        pumpingDays = round2(Math.max(0, still / P));
      }
    }
  }

  return {
    estimatedDailyFlOz,
    estimatedPerFeedFlOz,
    estimatedDailyMl,
    estimatedPerFeedMl,
    dailySurplusFlOz,
    volumeNeededFlOz,
    volumeStillNeededFlOz,
    pumpingDays,
    horizonDays: horizonDays != null ? round2(horizonDays) : null,
    stashSufficient,
    zeroPumping,
    deficitNote,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
