import type { RabbitCageSizeInput, RabbitCageSizeResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/**
 * Omni metric:
 * length = hop * 3
 * width = width
 * height = height * 1.5
 * area = width * hop * 3  (cm²) → m² / 10000
 */
export function calculateRabbitCageSize(
  input: RabbitCageSizeInput,
): RabbitCageSizeResult {
  const hop = parseNum(input.hopCm);
  const width = parseNum(input.widthCm);
  const height = parseNum(input.heightCm);

  if (hop === null || hop <= 0) {
    throw new Error('One hop distance must be positive.');
  }
  if (width === null || width <= 0) {
    throw new Error('Rabbit width must be positive.');
  }
  if (height === null || height <= 0) {
    throw new Error('Rabbit height must be positive.');
  }

  const lengthCm = Math.round(hop * 3 * 100) / 100;
  const widthCm = Math.round(width * 100) / 100;
  const heightCm = Math.round(height * 1.5 * 100) / 100;
  const areaM2 = Math.round(((width * hop * 3) / 10000) * 10000) / 10000;

  return {
    lengthCm,
    widthCm,
    heightCm,
    areaM2,
    interpretation: `Minimum cage ${lengthCm} × ${widthCm} × ${heightCm} cm (${areaM2} m² floor).`,
    sourceNote:
      'Omni Rabbit Cage Size: length=3×hop, width=rabbit width, height=1.5×rabbit height; area=width×hop×3.',
    disclaimer:
      'Minimum welfare guidance estimate — larger space and enrichment are strongly preferred.',
  };
}
