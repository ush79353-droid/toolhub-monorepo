/**
 * Approximate bolt torque / clamping force (Omni).
 *
 * T = K × F × d × (1 − l/100)
 * F = T / [K × d × (1 − l/100)]
 *
 * d in meters. Omni example: K=0.2, F=25000 lb, d=1/16 ft, l=40% → T=187.5 lbf·ft
 *
 * Source: https://www.omnicalculator.com/construction/bolt-torque
 */

import type { BoltTorqueResult } from './types';

export const SOURCE_NOTE =
  'Omni approximation T = K F d (1 − l/100). Does not include thread pitch effects.';

export const DISCLAIMER =
  'Approximate tightening estimate only. Always follow the fastener manufacturer’s torque specification.';

export function torqueFromForce(input: {
  k: number;
  forceN: number;
  diameterM: number;
  lubePercent: number;
}): number {
  if (!(input.k > 0)) throw new Error('K must be positive');
  if (!(input.diameterM > 0)) throw new Error('Diameter must be positive');
  if (!(input.lubePercent >= 0) || !(input.lubePercent < 100)) {
    throw new Error('Lubrication factor must be ≥ 0 and < 100%');
  }
  if (!(input.forceN > 0)) throw new Error('Clamping force must be positive');
  const factor = 1 - input.lubePercent / 100;
  return input.k * input.forceN * input.diameterM * factor;
}

export function forceFromTorque(input: {
  k: number;
  torqueNm: number;
  diameterM: number;
  lubePercent: number;
}): number {
  if (!(input.k > 0)) throw new Error('K must be positive');
  if (!(input.diameterM > 0)) throw new Error('Diameter must be positive');
  if (!(input.lubePercent >= 0) || !(input.lubePercent < 100)) {
    throw new Error('Lubrication factor must be ≥ 0 and < 100%');
  }
  if (!(input.torqueNm > 0)) throw new Error('Torque must be positive');
  const factor = 1 - input.lubePercent / 100;
  const denom = input.k * input.diameterM * factor;
  if (!(denom > 0)) throw new Error('Invalid K, diameter, or lubrication');
  return input.torqueNm / denom;
}

export function calculateBoltTorque(input: {
  k: number;
  diameterM: number;
  lubePercent: number;
  forceN: number | null;
  torqueNm: number | null;
  prefer: 'torque' | 'force';
}): BoltTorqueResult {
  let forceN: number;
  let torqueNm: number;
  if (input.prefer === 'torque') {
    if (input.forceN === null) throw new Error('Enter clamping force');
    forceN = input.forceN;
    torqueNm = torqueFromForce({
      k: input.k,
      forceN,
      diameterM: input.diameterM,
      lubePercent: input.lubePercent,
    });
  } else {
    if (input.torqueNm === null) throw new Error('Enter torque');
    torqueNm = input.torqueNm;
    forceN = forceFromTorque({
      k: input.k,
      torqueNm,
      diameterM: input.diameterM,
      lubePercent: input.lubePercent,
    });
  }

  return {
    k: input.k,
    lubePercent: input.lubePercent,
    diameterM: input.diameterM,
    forceN: Math.round(forceN * 1000) / 1000,
    torqueNm: Math.round(torqueNm * 1000) / 1000,
    interpretation: `T ≈ ${torqueNm.toFixed(3)} N·m for F ≈ ${forceN.toFixed(1)} N (K=${input.k}, l=${input.lubePercent}%).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
