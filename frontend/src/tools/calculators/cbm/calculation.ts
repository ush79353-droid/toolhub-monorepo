import {
  CONTAINERS,
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  SHIPPING_TYPES,
  WEIGHT_UNITS,
  type CbmResult,
  type ContainerType,
  type LengthUnit,
  type PackageResult,
  type ShippingType,
  type WeightUnit,
} from './types';

export function convertLengthToMeters(
  value: number,
  unit: LengthUnit
): number {
  const row = LENGTH_UNITS.find((u) => u.value === unit);
  if (!row) throw new Error(`Unknown length unit: ${unit}`);
  return value * row.toMeters;
}

export function convertWeightToKilograms(
  value: number,
  unit: WeightUnit
): number {
  const row = WEIGHT_UNITS.find((u) => u.value === unit);
  if (!row) throw new Error(`Unknown weight unit: ${unit}`);
  return value * row.toKg;
}

/** Single package CBM with dimensions already in meters. */
export function calculateSinglePackageCBM(
  lengthM: number,
  widthM: number,
  heightM: number
): number {
  if (
    !(lengthM > 0) ||
    !(widthM > 0) ||
    !(heightM > 0) ||
    !Number.isFinite(lengthM) ||
    !Number.isFinite(widthM) ||
    !Number.isFinite(heightM)
  ) {
    return NaN;
  }
  return lengthM * widthM * heightM;
}

export function calculateTotalCBM(
  cbmPerBox: number,
  quantity: number
): number {
  if (!Number.isFinite(cbmPerBox) || !Number.isFinite(quantity) || quantity < 0) {
    return NaN;
  }
  return cbmPerBox * quantity;
}

export function calculateTotalCargoWeight(
  weightKgPerBox: number,
  quantity: number
): number {
  if (
    !Number.isFinite(weightKgPerBox) ||
    !Number.isFinite(quantity) ||
    quantity < 0 ||
    weightKgPerBox < 0
  ) {
    return NaN;
  }
  return weightKgPerBox * quantity;
}

/**
 * Volumetric weight (kg) = volume_cm³ ÷ divisor.
 * Equiv: totalCbm × 1e6 / divisor.
 */
export function calculateVolumetricWeight(
  totalCbm: number,
  divisor: number
): number | null {
  if (!(totalCbm > 0) || !(divisor > 0) || !Number.isFinite(divisor)) {
    return null;
  }
  return (totalCbm * 1_000_000) / divisor;
}

export function calculateCargoDensity(
  totalWeightKg: number,
  totalCbm: number
): number | null {
  if (!(totalCbm > 0) || !Number.isFinite(totalWeightKg) || totalWeightKg < 0) {
    return null;
  }
  return totalWeightKg / totalCbm;
}

export function calculateChargeableWeight(
  actualKg: number,
  volumetricKg: number | null,
  applyMax: boolean
): { chargeable: number; basis: 'actual' | 'volumetric' | 'actual-only' } {
  if (!applyMax || volumetricKg == null) {
    return { chargeable: actualKg, basis: 'actual-only' };
  }
  if (volumetricKg > actualKg) {
    return { chargeable: volumetricKg, basis: 'volumetric' };
  }
  return { chargeable: actualKg, basis: 'actual' };
}

export function calculateContainerCapacity(
  type: ContainerType,
  count: number
): { perContainer: number; total: number; label: string } {
  const c = CONTAINERS.find((x) => x.value === type) ?? CONTAINERS[0]!;
  const n = Math.max(0, Math.floor(count));
  return {
    perContainer: c.volumeM3,
    total: c.volumeM3 * n,
    label: c.label,
  };
}

export function calculateContainerUtilization(
  totalCbm: number,
  capacityM3: number
): number | null {
  if (!(capacityM3 > 0) || !Number.isFinite(totalCbm) || totalCbm < 0) {
    return null;
  }
  return (totalCbm / capacityM3) * 100;
}

export function calculateRemainingContainerVolume(
  capacityM3: number,
  totalCbm: number
): number {
  if (!Number.isFinite(capacityM3) || !Number.isFinite(totalCbm)) return 0;
  return Math.max(0, capacityM3 - totalCbm);
}

export function formatCbm(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  if (n >= 100) return n.toFixed(2);
  if (n >= 1) return n.toFixed(3);
  if (n >= 0.001) return n.toFixed(4);
  return n.toExponential(2);
}

export function formatWeight(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (n >= 1000) return n.toFixed(1);
  if (n >= 10) return n.toFixed(2);
  return n.toFixed(3);
}

export function formatPct(n: number): string {
  if (!Number.isFinite(n)) return '—';
  return `${n.toFixed(1)}%`;
}

export interface PackageCalcInput {
  id: string;
  name: string;
  length: number;
  width: number;
  height: number;
  lengthUnit: LengthUnit;
  weight: number;
  weightUnit: WeightUnit;
  quantity: number;
}

export function calculatePackageRow(
  row: PackageCalcInput
): PackageResult {
  const lengthM = convertLengthToMeters(row.length, row.lengthUnit);
  const widthM = convertLengthToMeters(row.width, row.lengthUnit);
  const heightM = convertLengthToMeters(row.height, row.lengthUnit);
  const cbmPerBox = calculateSinglePackageCBM(lengthM, widthM, heightM);
  const weightKgPerBox = convertWeightToKilograms(row.weight, row.weightUnit);
  const quantity = Math.floor(row.quantity);
  return {
    id: row.id,
    name: row.name || 'Carton',
    lengthM,
    widthM,
    heightM,
    cbmPerBox,
    quantity,
    totalCbm: calculateTotalCBM(cbmPerBox, quantity),
    weightKgPerBox,
    totalWeightKg: calculateTotalCargoWeight(weightKgPerBox, quantity),
  };
}

export function generateCbmResult(args: {
  packages: PackageCalcInput[];
  shippingType: ShippingType;
  volumetricDivisor: number | null;
  containerType: ContainerType;
  containerCount: number;
}): CbmResult {
  const packages = args.packages.map(calculatePackageRow);
  const totalCbm = packages.reduce((s, p) => s + p.totalCbm, 0);
  const totalWeightKg = packages.reduce((s, p) => s + p.totalWeightKg, 0);
  const totalPackages = packages.reduce((s, p) => s + p.quantity, 0);
  const primary = packages[0]!;
  const cbmPerBox = primary.cbmPerBox;
  const weightPerBoxKg = primary.weightKgPerBox;

  const shipping =
    SHIPPING_TYPES.find((s) => s.value === args.shippingType) ??
    SHIPPING_TYPES[0]!;

  const divisor = args.volumetricDivisor;
  const volumetricWeightKg =
    divisor != null && divisor > 0
      ? calculateVolumetricWeight(totalCbm, divisor)
      : null;

  const charge = calculateChargeableWeight(
    totalWeightKg,
    volumetricWeightKg,
    shipping.applyChargeableMax
  );

  const cap = calculateContainerCapacity(
    args.containerType,
    args.containerCount
  );
  const utilizationPct = calculateContainerUtilization(totalCbm, cap.total);
  const remainingM3 = calculateRemainingContainerVolume(cap.total, totalCbm);
  const overCapacity = cap.total > 0 && totalCbm > cap.total + 1e-12;

  const densityKgM3 = calculateCargoDensity(totalWeightKg, totalCbm);

  const summaryText = [
    `Total CBM ${formatCbm(totalCbm)} m³`,
    `weight ${formatWeight(totalWeightKg)} kg`,
    packages.length > 1
      ? `${packages.length} package lines / ${totalPackages} pieces`
      : `${totalPackages} × ${formatCbm(cbmPerBox)} m³`,
    shipping.label,
    cap.label,
    utilizationPct != null
      ? `util ${formatPct(utilizationPct)}`
      : null,
    charge.basis !== 'actual-only'
      ? `chargeable ${formatWeight(charge.chargeable)} kg (${charge.basis})`
      : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    packages,
    cbmPerBox,
    totalCbm,
    totalWeightKg,
    weightPerBoxKg,
    totalPackages,
    densityKgM3,
    volumetricWeightKg,
    volumetricDivisor: divisor,
    chargeableWeightKg: charge.chargeable,
    chargeableBasis: charge.basis,
    shippingType: args.shippingType,
    shippingLabel: shipping.label,
    containerType: args.containerType,
    containerLabel: cap.label,
    containerCapacityM3: cap.perContainer,
    containerCount: Math.max(0, Math.floor(args.containerCount)),
    totalContainerCapacityM3: cap.total,
    utilizationPct,
    remainingM3,
    overCapacity,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(result: CbmResult, pageUrl: string): string {
  return `${result.summaryText}\n${pageUrl}`;
}
