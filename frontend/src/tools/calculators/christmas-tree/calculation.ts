import {
  BAUBLE_DENSITY_PRESETS,
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  type BaubleDensityPreset,
  type ChristmasTreeResult,
  type LengthUnit,
} from './types';

export function toMeters(value: number, unit: LengthUnit): number {
  const row = LENGTH_UNITS.find((u) => u.value === unit);
  return value * (row?.toMeters ?? 1);
}

export function fromMeters(meters: number, unit: LengthUnit): number {
  const row = LENGTH_UNITS.find((u) => u.value === unit);
  return meters / (row?.toMeters ?? 1);
}

/** Approximate cone volume V = (1/3) π r² H */
export function calculateTreeVolume(heightM: number, radiusM: number): number {
  if (!(heightM > 0) || !(radiusM > 0)) {
    throw new Error('Invalid tree dimensions.');
  }
  return (1 / 3) * Math.PI * radiusM * radiusM * heightM;
}

/** Cone lateral surface A = π r √(r² + h²) */
export function calculateConeLateralArea(
  heightM: number,
  radiusM: number
): number {
  if (!(heightM > 0) || !(radiusM > 0)) {
    throw new Error('Invalid tree dimensions.');
  }
  return Math.PI * radiusM * Math.sqrt(radiusM * radiusM + heightM * heightM);
}

/**
 * Arc length of a conical helix on a cone of height h and base radius r,
 * with `rotations` full turns from base to tip (Troy Henderson–style path).
 * Numerically integrated — trees are not perfect cones.
 */
export function calculateConicalHelixLength(
  heightM: number,
  radiusM: number,
  rotations: number
): number {
  if (!(heightM > 0) || !(radiusM > 0)) {
    throw new Error('Invalid helix dimensions.');
  }
  if (!(rotations >= 0) || !Number.isFinite(rotations)) {
    throw new Error('Invalid rotations.');
  }
  if (rotations === 0) {
    return heightM; // straight generator
  }

  const omega = 2 * Math.PI * rotations;
  const steps = 2000;
  let length = 0;
  let prevX = radiusM;
  let prevY = 0;
  let prevZ = 0;

  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const rad = radiusM * (1 - t);
    const angle = omega * t;
    const x = rad * Math.cos(angle);
    const y = rad * Math.sin(angle);
    const z = heightM * t;
    const dx = x - prevX;
    const dy = y - prevY;
    const dz = z - prevZ;
    length += Math.sqrt(dx * dx + dy * dy + dz * dz);
    prevX = x;
    prevY = y;
    prevZ = z;
  }
  return length;
}

/** Vertical spacing between turns → rotation count N ≈ H / spacing. */
export function rotationsFromSpacing(
  heightM: number,
  spacingM: number
): number {
  if (!(heightM > 0) || !(spacingM > 0)) {
    throw new Error('Invalid spacing.');
  }
  return heightM / spacingM;
}

export function spacingFromRotations(
  heightM: number,
  rotations: number
): number {
  if (!(heightM > 0) || !(rotations > 0)) {
    throw new Error('Invalid rotations for spacing.');
  }
  return heightM / rotations;
}

export function resolveBaubleDensityPerM2(
  preset: BaubleDensityPreset,
  customCount: number | null,
  areaM2: number
): { density: number; count: number } {
  const row = BAUBLE_DENSITY_PRESETS.find((p) => p.value === preset);
  if (!row) throw new Error('Unknown bauble density.');
  if (row.perM2 != null) {
    const count = Math.max(0, Math.round(row.perM2 * areaM2));
    return { density: row.perM2, count };
  }
  if (customCount == null || !(customCount >= 0)) {
    throw new Error('Custom bauble count required.');
  }
  const count = Math.round(customCount);
  const density = areaM2 > 0 ? count / areaM2 : 0;
  return { density, count };
}

/** Simple circular footprint coverage estimate (not packing-optimized). */
export function calculateBaubleCoveragePercent(
  count: number,
  baubleDiameterM: number,
  areaM2: number
): number {
  if (!(areaM2 > 0) || !(baubleDiameterM > 0) || !(count >= 0)) return 0;
  const footprint = count * Math.PI * (baubleDiameterM / 2) ** 2;
  return Math.min(100, (footprint / areaM2) * 100);
}

export function formatLength(meters: number, unit: LengthUnit): string {
  const v = fromMeters(meters, unit);
  return `${formatNumber(v)} ${unit}`;
}

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 100) return String(Number(n.toFixed(1)));
  if (abs >= 1) return String(Number(n.toFixed(2)));
  return String(Number(n.toPrecision(4)));
}

export function generateChristmasTreeResult(params: {
  heightM: number;
  diameterM: number;
  lengthUnit: LengthUnit;
  rotations: number;
  baubleDiameterM: number;
  baubleDensity: BaubleDensityPreset;
  customBaubleCount: number | null;
}): ChristmasTreeResult {
  const radiusM = params.diameterM / 2;
  const lateralAreaM2 = calculateConeLateralArea(params.heightM, radiusM);
  const coneVolumeM3 = calculateTreeVolume(params.heightM, radiusM);
  const strandLengthM = calculateConicalHelixLength(
    params.heightM,
    radiusM,
    params.rotations
  );
  const strandSpacingM =
    params.rotations > 0
      ? spacingFromRotations(params.heightM, params.rotations)
      : params.heightM;

  const { density, count } = resolveBaubleDensityPerM2(
    params.baubleDensity,
    params.customBaubleCount,
    lateralAreaM2
  );
  const coverage = calculateBaubleCoveragePercent(
    count,
    params.baubleDiameterM,
    lateralAreaM2
  );

  return {
    heightM: params.heightM,
    diameterM: params.diameterM,
    radiusM,
    heightFormatted: formatLength(params.heightM, params.lengthUnit),
    diameterFormatted: formatLength(params.diameterM, params.lengthUnit),
    lateralAreaM2,
    lateralAreaFormatted: `${formatNumber(lateralAreaM2)} m²`,
    coneVolumeM3,
    coneVolumeFormatted: `${formatNumber(coneVolumeM3)} m³`,
    rotations: params.rotations,
    strandSpacingM,
    strandSpacingFormatted: formatLength(strandSpacingM, params.lengthUnit),
    strandLengthM,
    strandLengthFormatted: formatLength(strandLengthM, params.lengthUnit),
    baubleDiameterM: params.baubleDiameterM,
    baubleCount: count,
    baubleCoveragePercent: coverage,
    baubleDensityPerM2: density,
    baubleSummary: `≈ ${count} baubles · ~${formatNumber(coverage)}% surface footprint · ${formatNumber(density)} /m²`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ChristmasTreeResult,
  pageUrl: string
): string {
  return [
    'Christmas Tree Calculator — Omega Calculators',
    `Foliage height: ${result.heightFormatted}`,
    `Bottom diameter: ${result.diameterFormatted}`,
    `Strand length (lights/ribbons): ${result.strandLengthFormatted} (${formatNumber(result.rotations)} rotations)`,
    `Baubles: ${result.baubleSummary}`,
    `Cone lateral area ≈ ${result.lateralAreaFormatted}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
