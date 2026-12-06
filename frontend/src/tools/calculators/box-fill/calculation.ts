/**
 * Electrical box fill — NFPA 70 / NEC 2020 Article 314.16(B).
 *
 * Conductors: 1 allowance each (based on largest conductor volume)
 * Internal clamps: 1 allowance total if present
 * Support fittings: 1 allowance total if present
 * Devices: 2 allowances each
 * Grounds: 1 for 1–4; then +1/4 each additional (based on largest ground)
 *
 * Omni fixture: 8 conductors #12, clamps yes, 2 devices, 5 grounds #12
 * → 14.25 allowances → 32.0625 in³
 *
 * Source: NFPA 70 NEC 2020 Table 314.16(B); Omni box-fill calculator
 */

import type { AwgSize, BoxFillResult } from './types';

export const SOURCE_NOTE =
  'NEC 2020 Art. 314.16(B) volume allowances × Table 314.16(B) free space per conductor.';

export const DISCLAIMER =
  'Educational estimate based on NEC 2020 Art. 314.16(B). Not a substitute for a qualified electrician or AHJ review.';

/** Free space per conductor — cm³ and in³ from NEC 2020 Table 314.16(B). */
export const VOLUME_TABLE: Record<
  AwgSize,
  { cm3: number; in3: number }
> = {
  '18': { cm3: 24.6, in3: 1.5 },
  '16': { cm3: 28.7, in3: 1.75 },
  '14': { cm3: 32.8, in3: 2.0 },
  '12': { cm3: 36.9, in3: 2.25 },
  '10': { cm3: 41.0, in3: 2.5 },
  '8': { cm3: 49.2, in3: 3.0 },
  '6': { cm3: 81.9, in3: 5.0 },
};

export function groundingAllowance(count: number): number {
  if (count <= 0) return 0;
  if (count <= 4) return 1;
  return 1 + (count - 4) / 4;
}

export function calculateBoxFill(input: {
  conductorCount: number;
  largestConductorAwg: AwgSize;
  internalClamps: boolean;
  supportFittings: boolean;
  deviceCount: number;
  groundingCount: number;
  largestGroundAwg: AwgSize;
}): BoxFillResult {
  if (
    !Number.isInteger(input.conductorCount) ||
    input.conductorCount < 0
  ) {
    throw new Error('Conductor count must be a non-negative whole number');
  }
  if (!Number.isInteger(input.deviceCount) || input.deviceCount < 0) {
    throw new Error('Device count must be a non-negative whole number');
  }
  if (!Number.isInteger(input.groundingCount) || input.groundingCount < 0) {
    throw new Error('Grounding count must be a non-negative whole number');
  }

  const allowanceConductors = input.conductorCount;
  const allowanceClamps = input.internalClamps ? 1 : 0;
  const allowanceSupports = input.supportFittings ? 1 : 0;
  const allowanceDevices = 2 * input.deviceCount;
  const allowanceGrounds = groundingAllowance(input.groundingCount);
  const totalAllowance =
    allowanceConductors +
    allowanceClamps +
    allowanceSupports +
    allowanceDevices +
    allowanceGrounds;

  const conductorVol = VOLUME_TABLE[input.largestConductorAwg];
  const groundVol = VOLUME_TABLE[input.largestGroundAwg];

  const volumeIn3 =
    (allowanceConductors +
      allowanceClamps +
      allowanceSupports +
      allowanceDevices) *
      conductorVol.in3 +
    allowanceGrounds * groundVol.in3;
  const volumeCm3 =
    (allowanceConductors +
      allowanceClamps +
      allowanceSupports +
      allowanceDevices) *
      conductorVol.cm3 +
    allowanceGrounds * groundVol.cm3;
  const volumeMm3 = volumeCm3 * 1000;

  return {
    allowanceConductors,
    allowanceClamps,
    allowanceSupports,
    allowanceDevices,
    allowanceGrounds,
    totalAllowance: Math.round(totalAllowance * 1000) / 1000,
    volumeMm3: Math.round(volumeMm3 * 1000) / 1000,
    volumeIn3: Math.round(volumeIn3 * 10000) / 10000,
    interpretation: `${totalAllowance} volume allowances → ${volumeMm3.toFixed(0)} mm³ (${volumeIn3.toFixed(2)} in³) per NEC 2020 314.16(B).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
