/**
 * Balloon arch — pure math.
 * Half-ellipse: a=W/2, b=H; C≈π[3(a+b)−√((3a+b)(a+3b))]; L=C/2
 * Semicircle: L=πW/2 (expects H≈W/2)
 * Regular: N=ceil(L/(k·D)); Clustered: clusters=ceil(L/S), N=clusters×B
 */

import { formatCurrencyValue, type SupportedCurrency } from '@/tools/shared/currency';
import type {
  ArchGeometry,
  ArchType,
  BalloonArchResult,
  BalloonPricingMode,
  ColorAllocation,
  DiameterUnit,
  LengthUnit,
} from './types';

export const MM_PER_CM = 10;
export const MM_PER_M = 1000;
export const MM_PER_IN = 25.4;
export const MM_PER_FT = 304.8;

export function convertLengthToMeters(value: number, unit: LengthUnit): number {
  if (unit === 'm') return value;
  if (unit === 'cm') return value / 100;
  if (unit === 'mm') return value / 1000;
  if (unit === 'in') return value * 0.0254;
  return value * 0.3048;
}

export function convertMetersToLength(m: number, unit: LengthUnit): number {
  if (unit === 'm') return m;
  if (unit === 'cm') return m * 100;
  if (unit === 'mm') return m * 1000;
  if (unit === 'in') return m / 0.0254;
  return m / 0.3048;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return convertMetersToLength(convertLengthToMeters(value, from), to);
}

export function convertDiameterToMeters(
  value: number,
  unit: DiameterUnit,
): number {
  if (unit === 'cm') return value / 100;
  if (unit === 'mm') return value / 1000;
  return value * 0.0254;
}

export function convertMetersToDiameter(
  m: number,
  unit: DiameterUnit,
): number {
  if (unit === 'cm') return m * 100;
  if (unit === 'mm') return m * 1000;
  return m / 0.0254;
}

/** Ramanujan approx for full ellipse circumference; returns half for arch. */
export function calculateHalfEllipseLength(
  widthMeters: number,
  heightMeters: number,
): number {
  const a = widthMeters / 2;
  const b = heightMeters;
  const C =
    Math.PI *
    (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
  return C / 2;
}

export function calculateSemicircleLength(widthMeters: number): number {
  return (Math.PI * widthMeters) / 2;
}

export function calculateArchLength(args: {
  geometry: ArchGeometry;
  widthMeters: number;
  heightMeters: number;
  measuredLengthMeters?: number;
}): number {
  if (args.geometry === 'measured') {
    return args.measuredLengthMeters ?? NaN;
  }
  if (args.geometry === 'semicircle') {
    return calculateSemicircleLength(args.widthMeters);
  }
  return calculateHalfEllipseLength(args.widthMeters, args.heightMeters);
}

export function calculateRegularBalloonCount(
  archLengthMeters: number,
  diameterMeters: number,
  packingFactor: number,
): number {
  const spacing = packingFactor * diameterMeters;
  if (!(spacing > 0)) return NaN;
  return Math.ceil(archLengthMeters / spacing);
}

export function calculateClusterCount(
  archLengthMeters: number,
  clusterSpacingMeters: number,
): number {
  if (!(clusterSpacingMeters > 0)) return NaN;
  return Math.ceil(archLengthMeters / clusterSpacingMeters);
}

export function calculateClusteredBalloonCount(
  clusterCount: number,
  balloonsPerCluster: number,
): number {
  return clusterCount * balloonsPerCluster;
}

export function calculateExtraBalloons(
  base: number,
  extraPercent: number,
): number {
  return Math.ceil(base * (extraPercent / 100));
}

export function calculateRecommendedBalloons(
  base: number,
  extras: number,
): number {
  return base + extras;
}

export function calculateIndividualBalloonCost(
  recommended: number,
  pricePerBalloon: number,
): number {
  return recommended * pricePerBalloon;
}

export function calculatePackRequirements(
  recommended: number,
  balloonsPerPack: number,
): { packsRequired: number; balloonsPurchased: number; unusedBalloons: number } {
  const packsRequired = Math.ceil(recommended / balloonsPerPack);
  const balloonsPurchased = packsRequired * balloonsPerPack;
  return {
    packsRequired,
    balloonsPurchased,
    unusedBalloons: balloonsPurchased - recommended,
  };
}

export function calculatePackCost(
  packsRequired: number,
  pricePerPack: number,
): number {
  return packsRequired * pricePerPack;
}

export function calculateMaterialCost(
  lines: readonly { quantity: number; unitPrice: number }[],
): number {
  return lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);
}

export function calculateTotalProjectCost(
  balloonCost: number,
  materialsCost: number,
): number {
  return balloonCost + materialsCost;
}

/**
 * Largest-remainder allocation so color counts sum exactly to total.
 */
export function allocateBalloonColors(
  total: number,
  slots: readonly { id: string; label: string; hex: string; percent: number }[],
): ColorAllocation[] {
  if (total <= 0 || slots.length === 0) {
    return slots.map((s) => ({ ...s, count: 0 }));
  }
  const raw = slots.map((s) => ({
    ...s,
    exact: (total * s.percent) / 100,
  }));
  const floors = raw.map((r) => ({
    ...r,
    count: Math.floor(r.exact),
    frac: r.exact - Math.floor(r.exact),
  }));
  const assigned = floors.reduce((s, f) => s + f.count, 0);
  let remaining = total - assigned;
  const order = [...floors].sort((a, b) => b.frac - a.frac);
  const bump = new Map<string, number>();
  for (const row of order) {
    if (remaining <= 0) break;
    bump.set(row.id, (bump.get(row.id) ?? 0) + 1);
    remaining -= 1;
  }
  return floors.map((f) => ({
    id: f.id,
    label: f.label,
    hex: f.hex,
    percent: f.percent,
    count: f.count + (bump.get(f.id) ?? 0),
  }));
}

export interface NumericBalloonArchInput {
  heightMeters: number;
  widthMeters: number;
  geometry: ArchGeometry;
  measuredLengthMeters: number | null;
  archType: ArchType;
  balloonDiameterMeters: number;
  packingFactor: number;
  balloonsPerCluster: number;
  clusterSpacingFactor: number;
  extraPercent: number;
  pricingMode: BalloonPricingMode;
  balloonKind: BalloonArchResult['balloonKind'];
  pricePerBalloon: number | null;
  balloonsPerPack: number | null;
  pricePerPack: number | null;
  currency: SupportedCurrency;
  colors: readonly { id: string; label: string; hex: string; percent: number }[];
  materials: readonly { quantity: number; unitPrice: number }[];
  dimUnit: LengthUnit;
  diameterUnit: DiameterUnit;
}

export function calculateBalloonArch(
  input: NumericBalloonArchInput,
): BalloonArchResult | null {
  const {
    heightMeters,
    widthMeters,
    geometry,
    measuredLengthMeters,
    archType,
    balloonDiameterMeters,
    packingFactor,
    balloonsPerCluster,
    clusterSpacingFactor,
    extraPercent,
    pricingMode,
    balloonKind,
    pricePerBalloon,
    balloonsPerPack,
    pricePerPack,
    currency,
    colors,
    materials,
    dimUnit,
    diameterUnit,
  } = input;

  if (!(heightMeters > 0) || !(widthMeters > 0)) return null;
  if (!(balloonDiameterMeters > 0)) return null;
  if (!(packingFactor > 0)) return null;
  if (extraPercent < 0 || extraPercent > 100) return null;

  const warnings: string[] = [];
  const formulaSteps: string[] = [];

  if (geometry === 'semicircle') {
    const expectedH = widthMeters / 2;
    if (Math.abs(heightMeters - expectedH) > 1e-6) {
      warnings.push(
        `Semicircle uses L = πW/2 from width only. For a true semicircle height would be W/2 ≈ ${fmt(expectedH, 4)} m; entered height is ignored for length.`,
      );
    }
  }

  if (geometry === 'measured' && measuredLengthMeters == null) return null;

  const archLengthMeters = calculateArchLength({
    geometry,
    widthMeters,
    heightMeters,
    measuredLengthMeters: measuredLengthMeters ?? undefined,
  });
  if (!Number.isFinite(archLengthMeters) || !(archLengthMeters > 0)) {
    return null;
  }

  if (geometry === 'half-ellipse') {
    formulaSteps.push(
      `Half-ellipse: a=${fmt(widthMeters / 2, 4)} m, b=${fmt(heightMeters, 4)} m → L≈${fmt(archLengthMeters, 4)} m (Ramanujan/2).`,
    );
  } else if (geometry === 'semicircle') {
    formulaSteps.push(
      `Semicircle: L = π×${fmt(widthMeters, 4)}/2 ≈ ${fmt(archLengthMeters, 4)} m.`,
    );
  } else {
    formulaSteps.push(
      `Measured centerline override: L = ${fmt(archLengthMeters, 4)} m.`,
    );
  }

  let baseBalloons: number;
  let clusterCount: number | null = null;
  let clusterSpacingMeters: number | null = null;
  let balloonsPerClusterOut: number | null = null;

  if (archType === 'regular') {
    baseBalloons = calculateRegularBalloonCount(
      archLengthMeters,
      balloonDiameterMeters,
      packingFactor,
    );
    formulaSteps.push(
      `Regular: spacing = ${fmt(packingFactor, 3)}×D = ${fmt(packingFactor * balloonDiameterMeters, 4)} m → N = ⌈L/S⌉ = ${baseBalloons}.`,
    );
  } else {
    if (!Number.isInteger(balloonsPerCluster) || balloonsPerCluster < 3) {
      return null;
    }
    if (!(clusterSpacingFactor > 0)) return null;
    clusterSpacingMeters = clusterSpacingFactor * balloonDiameterMeters;
    clusterCount = calculateClusterCount(
      archLengthMeters,
      clusterSpacingMeters,
    );
    if (!Number.isFinite(clusterCount)) return null;
    balloonsPerClusterOut = balloonsPerCluster;
    baseBalloons = calculateClusteredBalloonCount(
      clusterCount,
      balloonsPerCluster,
    );
    formulaSteps.push(
      `Clustered: S_cluster = ${fmt(clusterSpacingFactor, 3)}×D = ${fmt(clusterSpacingMeters, 4)} m → clusters = ${clusterCount} × ${balloonsPerCluster} = ${baseBalloons}.`,
    );
  }

  if (!Number.isFinite(baseBalloons) || baseBalloons < 0) return null;
  if (baseBalloons > 100_000) {
    warnings.push(
      'Very large balloon count — treat as a coarse estimate; consider denser packing review.',
    );
  }

  const extraBalloons = calculateExtraBalloons(baseBalloons, extraPercent);
  const recommendedBalloons = calculateRecommendedBalloons(
    baseBalloons,
    extraBalloons,
  );
  formulaSteps.push(
    `Extras ${fmt(extraPercent, 0)}%: ⌈${baseBalloons}×${fmt(extraPercent / 100, 2)}⌉ = ${extraBalloons} → total ${recommendedBalloons}.`,
  );

  let balloonCost = 0;
  let packsRequired: number | null = null;
  let balloonsPurchased: number | null = null;
  let unusedBalloons: number | null = null;
  let packCost: number | null = null;

  if (pricingMode === 'individual') {
    if (pricePerBalloon == null || pricePerBalloon < 0) return null;
    balloonCost = calculateIndividualBalloonCost(
      recommendedBalloons,
      pricePerBalloon,
    );
    formulaSteps.push(
      `Individual: ${recommendedBalloons} × ${fmt(pricePerBalloon, 2)} = ${fmt(balloonCost, 2)}.`,
    );
  } else {
    if (
      balloonsPerPack == null ||
      !(balloonsPerPack > 0) ||
      !Number.isInteger(balloonsPerPack)
    ) {
      return null;
    }
    if (pricePerPack == null || pricePerPack < 0) return null;
    const packs = calculatePackRequirements(
      recommendedBalloons,
      balloonsPerPack,
    );
    packsRequired = packs.packsRequired;
    balloonsPurchased = packs.balloonsPurchased;
    unusedBalloons = packs.unusedBalloons;
    packCost = calculatePackCost(packsRequired, pricePerPack);
    balloonCost = packCost;
    formulaSteps.push(
      `Packs: ⌈${recommendedBalloons}/${balloonsPerPack}⌉ = ${packsRequired} packs → cost ${fmt(packCost, 2)} (${unusedBalloons} leftover).`,
    );
  }

  const materialsCost = calculateMaterialCost(materials);
  const totalProjectCost = calculateTotalProjectCost(
    balloonCost,
    materialsCost,
  );

  const colorAllocations = allocateBalloonColors(
    recommendedBalloons,
    colors,
  );

  warnings.push(
    'Balloon counts are geometric estimates — actual need varies with inflation, overlap, and technique.',
  );
  warnings.push(
    'Inflated diameter may differ from the manufacturer’s nominal size.',
  );

  return {
    geometry,
    archType,
    heightMeters,
    widthMeters,
    archLengthMeters,
    balloonDiameterMeters,
    packingFactor,
    balloonsPerCluster: balloonsPerClusterOut,
    clusterSpacingMeters,
    clusterCount,
    baseBalloons,
    extraBalloons,
    recommendedBalloons,
    pricingMode,
    balloonKind,
    pricePerBalloon:
      pricingMode === 'individual' ? pricePerBalloon : null,
    balloonCost,
    packsRequired,
    balloonsPurchased,
    unusedBalloons,
    packCost,
    materialsCost,
    totalProjectCost,
    currency,
    colorAllocations,
    formulaSteps,
    warnings,
    dimUnit,
    diameterUnit,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency,
): string {
  return formatCurrencyValue(amount, currency);
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatLength(
  meters: number,
  unit: LengthUnit,
  digits = 2,
): string {
  return `${fmt(convertMetersToLength(meters, unit), digits)} ${unit}`;
}

export function formatDiameter(
  meters: number,
  unit: DiameterUnit,
  digits = 1,
): string {
  return `${fmt(convertMetersToDiameter(meters, unit), digits)} ${unit}`;
}
