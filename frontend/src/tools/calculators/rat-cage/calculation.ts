import type { RatCageInput, RatCageResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/**
 * Omni: volume_cm3 = length * width * height
 * rats = floor(volume_cm3 / ratspaceunit) with 57000 / 71000 cm³ presets.
 */
export function calculateRatCage(input: RatCageInput): RatCageResult {
  const h = parseNum(input.heightCm);
  const l = parseNum(input.lengthCm);
  const w = parseNum(input.widthCm);
  if (h === null || h <= 0) throw new Error('Height must be positive.');
  if (l === null || l <= 0) throw new Error('Length must be positive.');
  if (w === null || w <= 0) throw new Error('Width must be positive.');

  let litersPerRat: number;
  if (input.spaceMode === '57') litersPerRat = 57;
  else if (input.spaceMode === '71') litersPerRat = 71;
  else {
    const custom = parseNum(input.customLitersPerRat);
    if (custom === null || custom <= 0) {
      throw new Error('Custom space per rat must be positive liters.');
    }
    litersPerRat = custom;
  }

  const volumeCm3 = l * w * h;
  const volumeL = Math.round((volumeCm3 / 1000) * 1000) / 1000;
  const maxRats = Math.floor(volumeCm3 / (litersPerRat * 1000));

  return {
    volumeL,
    litersPerRat,
    maxRats,
    interpretation: `${volumeL} L cage can fit at most ${maxRats} rat(s) at ${litersPerRat} L each.`,
    sourceNote:
      'Omni Rat cage: volume = L×W×H (cm³); rats = floor(volume ÷ space_cm³) with 57 L / 71 L presets.',
    disclaimer:
      'Capacity estimate only — enrichment, levels, and welfare guidance may require more space.',
  };
}
