import type { RaisedBedSoilInput, RaisedBedSoilResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function toMetres(value: number, unit: 'm' | 'cm'): number {
  return unit === 'cm' ? value / 100 : value;
}

/**
 * Omni: soil_rect = quantity * depth * length * width
 * with SI metres → volume m³ (depth entered as cm → m).
 * Mix components = volume × percentage; percentages sum to 1.
 */
export function calculateRaisedBedSoil(
  input: RaisedBedSoilInput,
): RaisedBedSoilResult {
  const lengthRaw = parseNum(input.length);
  const widthRaw = parseNum(input.width);
  const depthCm = parseNum(input.depthCm);
  const quantity = parseNum(input.quantity);

  if (lengthRaw === null || lengthRaw <= 0) {
    throw new Error('Length must be positive.');
  }
  if (widthRaw === null || widthRaw <= 0) {
    throw new Error('Width must be positive.');
  }
  if (depthCm === null || depthCm <= 0) {
    throw new Error('Depth must be positive.');
  }
  if (quantity === null || quantity <= 0) {
    throw new Error('Bed count must be positive.');
  }

  const lengthM = toMetres(lengthRaw, input.lengthUnit);
  const widthM = toMetres(widthRaw, input.widthUnit);
  const depthM = depthCm / 100;
  const volumeM3 =
    Math.round(quantity * depthM * lengthM * widthM * 1e6) / 1e6;

  let topsoilM3: number | null = null;
  let compostM3: number | null = null;
  let othersM3: number | null = null;

  const hasMix =
    input.mixId !== '' ||
    input.topsoilPct.trim() !== '' ||
    input.compostPct.trim() !== '' ||
    input.othersPct.trim() !== '';

  if (hasMix) {
    const t = parseNum(input.topsoilPct);
    const c = parseNum(input.compostPct);
    const o = parseNum(input.othersPct);
    if (t === null || c === null || o === null) {
      throw new Error('Enter all mix percentages.');
    }
    if (t < 0 || c < 0 || o < 0) {
      throw new Error('Mix percentages cannot be negative.');
    }
    const sum = t + c + o;
    if (Math.abs(sum - 1) > 0.01 && Math.abs(sum - 100) > 0.5) {
      throw new Error('Mix percentages must sum to 100% (or 1.0).');
    }
    const scale = sum > 1.5 ? 100 : 1;
    const tp = t / scale;
    const cp = c / scale;
    const op = o / scale;
    topsoilM3 = Math.round(volumeM3 * tp * 1e6) / 1e6;
    compostM3 = Math.round(volumeM3 * cp * 1e6) / 1e6;
    othersM3 = Math.round(volumeM3 * op * 1e6) / 1e6;
  }

  return {
    volumeM3,
    topsoilM3,
    compostM3,
    othersM3,
    interpretation: `${volumeM3} m³ soil for ${quantity} bed(s).`,
    sourceNote:
      'Omni Raised Bed Soil: volume = beds × depth × length × width (SI); mix parts = volume × recipe fractions.',
    disclaimer:
      'Volume estimate only — allow extra for settling and uneven bed bottoms.',
  };
}
