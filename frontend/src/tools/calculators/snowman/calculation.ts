import {
  AREA_UNITS,
  DENSITY_PRESETS,
  DEPTH_UNITS,
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  type AreaShape,
  type AreaUnit,
  type BallCount,
  type BallResult,
  type CalcMode,
  type DepthUnit,
  type DriveDim,
  type LengthUnit,
  type RatioPreset,
  type SnowmanResult,
  type SunExposure,
  type SurvivalBand,
  type WindLevel,
  type DensityPreset,
} from './types';

export function lengthToMeters(value: number, unit: LengthUnit): number {
  const u = LENGTH_UNITS.find((x) => x.value === unit)!;
  return value * u.toM;
}

export function depthToMeters(value: number, unit: DepthUnit): number {
  const u = DEPTH_UNITS.find((x) => x.value === unit)!;
  return value * u.toM;
}

export function areaToM2(value: number, unit: AreaUnit): number {
  const u = AREA_UNITS.find((x) => x.value === unit)!;
  return value * u.toM2;
}

export function metersToUnit(meters: number, unit: LengthUnit): number {
  return meters / LENGTH_UNITS.find((x) => x.value === unit)!.toM;
}

export function calculateSphereVolume(diameterM: number): number {
  if (diameterM < 0 || !Number.isFinite(diameterM)) return 0;
  return (Math.PI * diameterM ** 3) / 6;
}

export function calculateSnowballMass(
  volumeM3: number,
  densityKgM3: number
): number {
  return volumeM3 * densityKgM3;
}

export function calculateSnowArea(args: {
  shape: AreaShape;
  lengthM: number;
  widthM: number;
  radiusM: number;
}): number {
  if (args.shape === 'circle') {
    return Math.PI * args.radiusM ** 2;
  }
  return args.lengthM * args.widthM;
}

export function calculateAvailableSnow(
  areaM2: number,
  depthM: number
): number {
  return Math.max(0, areaM2) * Math.max(0, depthM);
}

/**
 * Ratio parts are always small → large (top → bottom sizes).
 * Presets 1:2:3 and 3:5:8 mean small:medium:large.
 */
export function resolveRatioParts(
  ballCount: BallCount,
  preset: RatioPreset,
  custom: number[]
): number[] {
  let parts: number[];
  if (preset === '1-2-3') parts = [1, 2, 3];
  else if (preset === '3-5-8') parts = [3, 5, 8];
  else parts = custom.map((n) => n);
  if (ballCount === 2) {
    if (preset === 'custom') {
      if (parts.length < 2) throw new Error('Need two custom ratio parts.');
      return [parts[0]!, parts[1]!];
    }
    return preset === '1-2-3' ? [1, 2] : [5, 8];
  }
  if (parts.length < 3) throw new Error('Need three ratio parts.');
  return [parts[0]!, parts[1]!, parts[2]!];
}

/**
 * Returns diameters bottom → top (large → small) for stacking.
 * `ratioParts` remain small→large for labels/drive indices.
 */
export function calculateSnowmanDimensions(args: {
  ballCount: BallCount;
  ratioParts: number[];
  driveDim: DriveDim;
  driveMeters: number;
}): number[] {
  const parts = args.ratioParts; // small → large
  if (parts.some((p) => !(p > 0))) throw new Error('Ratio parts must be > 0.');
  const sum = parts.reduce((a, b) => a + b, 0);
  const drive = args.driveMeters;
  if (!(drive > 0)) throw new Error('Dimension must be greater than zero.');

  let sizedSmallToLarge: number[];
  if (args.driveDim === 'height') {
    sizedSmallToLarge = parts.map((p) => (drive * p) / sum);
  } else {
    if (args.driveDim === 'medium' && args.ballCount === 2) {
      throw new Error('Medium ball only applies to three-ball snowmen.');
    }
    const idx =
      args.driveDim === 'small'
        ? 0
        : args.driveDim === 'medium'
          ? 1
          : parts.length - 1;
    const base = drive / parts[idx]!;
    sizedSmallToLarge = parts.map((p) => base * p);
  }
  // Stack bottom (largest) → top (smallest)
  return [...sizedSmallToLarge].reverse();
}

export function scaleDiametersToVolume(
  diametersM: number[],
  targetVolumeM3: number
): number[] {
  const current = diametersM.reduce(
    (s, d) => s + calculateSphereVolume(d),
    0
  );
  if (!(current > 0) || !(targetVolumeM3 > 0)) return diametersM.map(() => 0);
  const scale = Math.cbrt(targetVolumeM3 / current);
  return diametersM.map((d) => d * scale);
}

export function resolveDensityKgM3(
  preset: DensityPreset,
  custom: number
): number {
  const row = DENSITY_PRESETS.find((d) => d.id === preset)!;
  if (row.kgPerM3 != null) return row.kgPerM3;
  if (!(custom > 0)) throw new Error('Custom density must be greater than 0.');
  return custom;
}

export function estimateSnowmanSurvival(args: {
  ambientC: number | null;
  sun: SunExposure;
  wind: WindLevel;
}): { band: SurvivalBand; text: string } {
  if (args.ambientC == null || !Number.isFinite(args.ambientC)) {
    return {
      band: 'moderate',
      text: 'Enter an ambient temperature for a qualitative melt-risk band. Exact survival hours are not predicted.',
    };
  }
  let score = 0;
  if (args.ambientC <= -5) score += 2;
  else if (args.ambientC <= 0) score += 1;
  else if (args.ambientC <= 4) score -= 1;
  else score -= 2;

  if (args.sun === 'low') score += 1;
  else if (args.sun === 'high') score -= 2;

  if (args.wind === 'calm') score += 1;
  else if (args.wind === 'windy') score -= 1;

  let band: SurvivalBand;
  if (score >= 2) band = 'longer';
  else if (score >= 0) band = 'moderate';
  else band = 'short';

  const label =
    band === 'longer'
      ? 'Conditions favor a longer-lasting snowman'
      : band === 'moderate'
        ? 'Moderate melt risk'
        : 'Faster melting risk';

  return {
    band,
    text: `${label} at ~${args.ambientC}°C with ${args.sun} sun and ${args.wind} wind. Qualitative only—size, humidity, and radiation vary widely.`,
  };
}

export function formatMeters(m: number, unit: LengthUnit): string {
  const v = metersToUnit(m, unit);
  const digits = v >= 100 ? 1 : v >= 10 ? 2 : 3;
  return `${v.toFixed(digits)} ${unit}`;
}

export function formatVolume(m3: number): string {
  if (m3 >= 1) return `${m3.toFixed(3)} m³`;
  if (m3 >= 0.001) return `${(m3 * 1000).toFixed(2)} L`;
  return `${(m3 * 1e6).toFixed(1)} cm³`;
}

export function formatMass(kg: number): string {
  if (kg >= 1000) return `${(kg / 1000).toFixed(2)} t (${kg.toFixed(0)} kg)`;
  if (kg >= 1) return `${kg.toFixed(2)} kg (${(kg * 2.20462262).toFixed(1)} lb)`;
  return `${(kg * 1000).toFixed(0)} g (${(kg * 2.20462262).toFixed(2)} lb)`;
}

export function generateSnowmanResult(args: {
  mode: CalcMode;
  densityKgM3: number;
  depthM: number;
  areaM2: number;
  ballCount: BallCount;
  ratioParts: number[];
  ratioLabel: string;
  driveDim: DriveDim;
  driveMeters: number;
  liftThresholdKg: number;
  ambientC: number | null;
  sun: SunExposure;
  wind: WindLevel;
}): SnowmanResult {
  const available = calculateAvailableSnow(args.areaM2, args.depthM);
  let diameters = calculateSnowmanDimensions({
    ballCount: args.ballCount,
    ratioParts: args.ratioParts,
    driveDim: args.driveDim,
    driveMeters: args.driveMeters,
  });

  let required = diameters.reduce((s, d) => s + calculateSphereVolume(d), 0);

  if (args.mode === 'estimate') {
    if (!(available > 0)) {
      throw new Error('Need positive available snow to estimate size.');
    }
    diameters = scaleDiametersToVolume(diameters, available);
    required = available;
  }

  const labels =
    args.ballCount === 2
      ? ['Bottom (large)', 'Top (small)']
      : ['Bottom (large)', 'Middle', 'Top (small)'];

  const balls: BallResult[] = diameters.map((d, i) => {
    const volumeM3 = calculateSphereVolume(d);
    return {
      label: labels[i]!,
      diameterM: d,
      volumeM3,
      massKg: calculateSnowballMass(volumeM3, args.densityKgM3),
    };
  });

  const totalVolumeM3 = balls.reduce((s, b) => s + b.volumeM3, 0);
  const totalMassKg = balls.reduce((s, b) => s + b.massKg, 0);
  const heightM = diameters.reduce((s, d) => s + d, 0);
  const largestMassKg = Math.max(...balls.map((b) => b.massKg));
  const sufficiency =
    required > 0 ? available / required : Number.POSITIVE_INFINITY;
  const snowEnough = available + 1e-12 >= required;
  const leftoverVolumeM3 = Math.max(0, available - required);
  const shortfallVolumeM3 = Math.max(0, required - available);

  const liftNote =
    largestMassKg > args.liftThresholdKg
      ? `Largest ball ≈ ${formatMass(largestMassKg)} exceeds your ${args.liftThresholdKg} kg handling threshold—roll in place or get help.`
      : `Largest ball ≈ ${formatMass(largestMassKg)} is at or below your ${args.liftThresholdKg} kg threshold (still use care; thresholds are personal).`;

  const survival = estimateSnowmanSurvival({
    ambientC: args.ambientC,
    sun: args.sun,
    wind: args.wind,
  });

  const summaryText = [
    `${args.ballCount}-ball snowman (${args.ratioLabel}), height ${formatMeters(heightM, 'cm')}.`,
    `Volume ${formatVolume(totalVolumeM3)}, mass ${formatMass(totalMassKg)} at ${args.densityKgM3} kg/m³.`,
    snowEnough
      ? `Available snow covers the build with ${formatVolume(leftoverVolumeM3)} left.`
      : `Shortfall ${formatVolume(shortfallVolumeM3)} versus available snow.`,
    survival.text,
  ].join(' ');

  return {
    mode: args.mode,
    ballCount: args.ballCount,
    ratioLabel: args.ratioLabel,
    ratioParts: args.ratioParts,
    diametersM: diameters,
    heightM,
    balls,
    totalVolumeM3,
    totalMassKg,
    densityKgM3: args.densityKgM3,
    areaM2: args.areaM2,
    depthM: args.depthM,
    availableVolumeM3: available,
    requiredVolumeM3: required,
    sufficiency: Number.isFinite(sufficiency) ? sufficiency : 0,
    snowEnough,
    leftoverVolumeM3,
    shortfallVolumeM3,
    largestMassKg,
    liftThresholdKg: args.liftThresholdKg,
    liftNote,
    ambientC: args.ambientC,
    sun: args.sun,
    wind: args.wind,
    survivalBand: survival.band,
    survivalText: survival.text,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: SnowmanResult,
  pageUrl: string
): string {
  return [
    'Snowman Calculator — Omega Calculators',
    result.summaryText,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}

export function ratioLabelFromParts(parts: number[]): string {
  return parts.join(':');
}
