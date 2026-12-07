/**
 * Grow-room CO₂ enrichment volume (Omni).
 * required_m³ = (target_ppm − current_ppm) / 1e6 × volume_m³
 * flow_m³/hr = required_m³ / time_hr
 * https://www.omnicalculator.com/biology/co2-grow-room
 */

import type { Co2GrowRoomResult } from './types';

export const SOURCE_NOTE =
  'Omni: CO₂ needed = (target−current)/10⁶ × room volume; flow = needed / time.';

export const DISCLAIMER =
  'Educational horticulture estimate only. Elevated CO₂ is hazardous to people — ventilate and do not occupy enriched rooms. Typical plant enrichment targets cited around 1200–1500 ppm; occupational exposure limits differ.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateCo2GrowRoom(input: {
  widthM?: number | null;
  lengthM?: number | null;
  heightM?: number | null;
  volumeM3?: number | null;
  currentPpm: number;
  targetPpm: number;
  timeMinutes?: number | null;
}): Co2GrowRoomResult {
  const { currentPpm, targetPpm } = input;
  if (!Number.isFinite(currentPpm) || currentPpm < 0) {
    throw new Error('Current CO₂ must be a non-negative number (ppm).');
  }
  if (!Number.isFinite(targetPpm) || targetPpm < 0) {
    throw new Error('Target CO₂ must be a non-negative number (ppm).');
  }

  let areaM2: number | null = null;
  let volumeM3 = input.volumeM3 ?? null;

  const w = input.widthM ?? null;
  const l = input.lengthM ?? null;
  const h = input.heightM ?? null;

  if (w != null && l != null && w > 0 && l > 0) {
    areaM2 = w * l;
    if (h != null && h > 0) {
      volumeM3 = w * l * h;
    }
  }

  if (volumeM3 == null || !(volumeM3 > 0) || !Number.isFinite(volumeM3)) {
    throw new Error('Provide room volume or positive width, length, and height.');
  }

  const delta = targetPpm - currentPpm;
  if (delta < 0) {
    throw new Error('Target CO₂ must be greater than or equal to current CO₂.');
  }

  const requiredCo2M3 = (delta / 1_000_000) * volumeM3;

  let flowRateM3PerHr: number | null = null;
  const tMin = input.timeMinutes ?? null;
  if (tMin != null) {
    if (!(tMin > 0) || !Number.isFinite(tMin)) {
      throw new Error('Tank open time must be a positive number of minutes.');
    }
    const hours = tMin / 60;
    flowRateM3PerHr = requiredCo2M3 / hours;
  }

  let safetyNote: string | null = null;
  if (targetPpm > 5000) {
    safetyNote =
      'Target exceeds 5000 ppm — unsafe for occupied spaces. Do not enter without proper controls.';
  } else if (targetPpm > 1500) {
    safetyNote =
      'Target above ~1500 ppm may stress plants and raise human exposure risk. Confirm with a grow plan and safety guidance.';
  }

  return {
    areaM2: areaM2 == null ? null : round(areaM2, 6),
    volumeM3: round(volumeM3, 8),
    requiredCo2M3: round(requiredCo2M3, 10),
    flowRateM3PerHr:
      flowRateM3PerHr == null ? null : round(flowRateM3PerHr, 10),
    safetyNote,
    interpretation: `Δ${round(delta, 2)} ppm → ≈ ${round(requiredCo2M3, 6)} m³ CO₂ for ${round(volumeM3, 4)} m³ room${
      flowRateM3PerHr != null
        ? `; flow ≈ ${round(flowRateM3PerHr, 6)} m³/hr`
        : ''
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
