/**
 * Required ventilation airflow (CFM) from room volume and ACH.
 *
 * volume_m3 = floor_area_m2 × height_m
 * airflow_m3/s = volume_m3 × ACH / 3600
 * CFM = airflow_m3/s / 0.00047194745
 * equivalently CFM = volume_ft3 × ACH / 60
 *
 * Omni fixture: 20×15×8 ft, ACH 6 → 240 CFM
 * Source: Omni CFM Calculator / standard ACH→CFM relation
 */

import type { CfmResult } from './types';

export const M3S_PER_CFM = 0.00047194745;
export const FT_PER_M = 1 / 0.3048;

export const SOURCE_NOTE =
  'Required CFM = room volume × ACH / 60 (ft³ basis). SI: m³/s = volume_m³ × ACH / 3600; 1 CFM = 0.00047194745 m³/s.';

export const DISCLAIMER =
  'Educational ventilation worksheet only. Not a substitute for HVAC design or code compliance.';

function round(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function calculateCfmFromVolumeM3(
  volumeM3: number,
  ach: number,
): CfmResult {
  if (!(volumeM3 > 0)) throw new Error('Volume must be positive');
  if (!(ach > 0)) throw new Error('ACH must be positive');

  const airflowM3s = (volumeM3 * ach) / 3600;
  const cfm = airflowM3s / M3S_PER_CFM;
  const floorAreaM2 = Number.NaN;

  return {
    floorAreaM2,
    volumeM3: round(volumeM3, 6),
    cfm: round(cfm, 4),
    airflowM3s: round(airflowM3s, 8),
    interpretation: `At ${ach} ACH, required airflow is ${round(cfm, 2)} CFM (${round(airflowM3s, 6)} m³/s).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateCfmFromRoomM(
  lengthM: number,
  widthM: number,
  heightM: number,
  ach: number,
): CfmResult {
  if (!(lengthM > 0) || !(widthM > 0) || !(heightM > 0)) {
    throw new Error('Room dimensions must be positive');
  }
  if (!(ach > 0)) throw new Error('ACH must be positive');

  const floorAreaM2 = lengthM * widthM;
  const volumeM3 = floorAreaM2 * heightM;
  const base = calculateCfmFromVolumeM3(volumeM3, ach);
  return {
    ...base,
    floorAreaM2: round(floorAreaM2, 6),
  };
}

/** Imperial Omni article example. */
export function calculateCfmFromRoomFt(
  lengthFt: number,
  widthFt: number,
  heightFt: number,
  ach: number,
): number {
  const volumeFt3 = lengthFt * widthFt * heightFt;
  return (volumeFt3 * ach) / 60;
}
