import {
  ML_PER_BATH,
  ML_PER_DRIP,
  type DripFaucetInput,
  type DripFaucetResult,
  type TimeUnit,
} from './types';

/**
 * Omni Drip Faucet:
 * drips = rate_per_min × minutes × faucets
 * volume_mL = drips × 0.25
 * baths = volume_mL / 151416.471  (40 US gal)
 * https://www.omnicalculator.com/ecology/drip-faucet
 */

export const SOURCE_NOTE =
  'Omni: 0.25 mL per drip; bath volume 40 US gal (151416.471 mL).';

export const DISCLAIMER =
  'Educational water-waste estimate — drip size and bath volume are Omni assumptions, not a utility bill.';

const MINUTES_PER: Record<TimeUnit, number> = {
  sec: 1 / 60,
  min: 1,
  hrs: 60,
  days: 24 * 60,
  wk: 7 * 24 * 60,
  mos: (365.2425 / 12) * 24 * 60,
  yrs: 365.2425 * 24 * 60,
};

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePos(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) {
    throw new Error(`${label} must be positive.`);
  }
  return n;
}

export function toMinutes(value: number, unit: TimeUnit): number {
  return value * MINUTES_PER[unit];
}

export function calculateDripFaucet(input: DripFaucetInput): DripFaucetResult {
  const faucets = parsePos(input.faucetCount, 'number of leaking faucets');
  const dripsPerMinute = parsePos(
    input.dripsPerMinute,
    'drips from one faucet',
  );
  const timeValue = parsePos(input.timeValue, 'time period');
  if (!(input.timeUnit in MINUTES_PER)) {
    throw new Error('Select a time unit.');
  }

  const minutes = toMinutes(timeValue, input.timeUnit);
  const dripCount = dripsPerMinute * minutes * faucets;
  const volumeMl = dripCount * ML_PER_DRIP;
  const wastedWaterL = volumeMl / 1000;
  const potentialBaths = volumeMl / ML_PER_BATH;

  return {
    dripCount: round(dripCount, 0),
    wastedWaterL: round(wastedWaterL, 4),
    potentialBaths: round(potentialBaths, 1),
    interpretation: `≈ ${round(dripCount, 0).toLocaleString()} drips → ${round(wastedWaterL, 2)} L (≈ ${round(potentialBaths, 1)} baths at 40 US gal).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
