/**
 * CBM Calculator — cubic meters for cartons/cargo + optional volumetric / container utilization.
 * Estimates only; container volumes are approximate reference capacities, not guaranteed usable space.
 */

export const MODEL_NOTE =
  'CBM = L×W×H in meters (normalize units first). Total CBM = per-box × qty. Density = kg ÷ m³. Volumetric kg = (volume cm³) ÷ divisor (configurable; air often uses 6000). Chargeable weight = max(actual, volumetric) only when Air Freight is selected. Container utilization uses published approximate internal volumes—not guaranteed loadable capacity.';

export const DISCLAIMER =
  'Planning estimates only. Carrier rules, packing efficiency, and container specs vary. Nominal container volume is not guaranteed usable cargo space.';

export const GUIDANCE_NOTE =
  'Enter carton L×W×H, weight, and quantity. Review total CBM, weight, optional volumetric/chargeable weight, and container utilization.';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type WeightUnit = 'kg' | 'g' | 'lb';
export type ShippingType =
  | 'air'
  | 'sea'
  | 'road'
  | 'rail'
  | 'general';
export type ContainerType =
  | '20ft'
  | '40ft'
  | '40hc'
  | '45hc';

export const LENGTH_UNITS: readonly {
  value: LengthUnit;
  label: string;
  toMeters: number;
}[] = [
  { value: 'mm', label: 'mm', toMeters: 0.001 },
  { value: 'cm', label: 'cm', toMeters: 0.01 },
  { value: 'm', label: 'm', toMeters: 1 },
  { value: 'in', label: 'in', toMeters: 0.0254 },
  { value: 'ft', label: 'ft', toMeters: 0.3048 },
];

export const WEIGHT_UNITS: readonly {
  value: WeightUnit;
  label: string;
  toKg: number;
}[] = [
  { value: 'kg', label: 'kg', toKg: 1 },
  { value: 'g', label: 'g', toKg: 0.001 },
  { value: 'lb', label: 'lb', toKg: 0.45359237 },
];

/** Approximate internal volumes (m³) — illustrative; models vary. */
export const CONTAINERS: readonly {
  value: ContainerType;
  label: string;
  lengthM: number;
  widthM: number;
  heightM: number;
  volumeM3: number;
  note: string;
}[] = [
  {
    value: '20ft',
    label: '20-foot Standard',
    lengthM: 5.9,
    widthM: 2.35,
    heightM: 2.39,
    volumeM3: 33.2,
    note: 'Approx. internal volume ~33.2 m³',
  },
  {
    value: '40ft',
    label: '40-foot Standard',
    lengthM: 12.03,
    widthM: 2.35,
    heightM: 2.39,
    volumeM3: 67.7,
    note: 'Approx. internal volume ~67.7 m³',
  },
  {
    value: '40hc',
    label: '40-foot High Cube',
    lengthM: 12.03,
    widthM: 2.35,
    heightM: 2.69,
    volumeM3: 76.4,
    note: 'Approx. internal volume ~76.4 m³',
  },
  {
    value: '45hc',
    label: '45-foot High Cube',
    lengthM: 13.56,
    widthM: 2.35,
    heightM: 2.69,
    volumeM3: 86.0,
    note: 'Approx. internal volume ~86 m³',
  },
];

export const SHIPPING_TYPES: readonly {
  value: ShippingType;
  label: string;
  /** Suggested volumetric divisor (cm³ per kg); null = leave blank for user. */
  defaultDivisor: number | null;
  applyChargeableMax: boolean;
}[] = [
  {
    value: 'air',
    label: 'Air Freight',
    defaultDivisor: 6000,
    applyChargeableMax: true,
  },
  {
    value: 'sea',
    label: 'Sea Freight',
    defaultDivisor: null,
    applyChargeableMax: false,
  },
  {
    value: 'road',
    label: 'Road Freight',
    defaultDivisor: null,
    applyChargeableMax: false,
  },
  {
    value: 'rail',
    label: 'Rail Freight',
    defaultDivisor: null,
    applyChargeableMax: false,
  },
  {
    value: 'general',
    label: 'General Cargo',
    defaultDivisor: null,
    applyChargeableMax: false,
  },
];

export interface PackageRow {
  id: string;
  name: string;
  length: string;
  width: string;
  height: string;
  lengthUnit: LengthUnit;
  weight: string;
  weightUnit: WeightUnit;
  quantity: string;
}

export interface CbmInput {
  /** Single-carton mode fields (also used as first package when multi is off). */
  length: string;
  width: string;
  height: string;
  lengthUnit: LengthUnit;
  weight: string;
  weightUnit: WeightUnit;
  quantity: string;
  multiPackage: boolean;
  packages: PackageRow[];
  shippingType: ShippingType;
  volumetricDivisor: string;
  containerType: ContainerType;
  containerCount: string;
}

export interface PackageResult {
  id: string;
  name: string;
  lengthM: number;
  widthM: number;
  heightM: number;
  cbmPerBox: number;
  quantity: number;
  totalCbm: number;
  weightKgPerBox: number;
  totalWeightKg: number;
}

export interface CbmResult {
  packages: PackageResult[];
  cbmPerBox: number;
  totalCbm: number;
  totalWeightKg: number;
  weightPerBoxKg: number;
  totalPackages: number;
  densityKgM3: number | null;
  volumetricWeightKg: number | null;
  volumetricDivisor: number | null;
  chargeableWeightKg: number | null;
  chargeableBasis: 'actual' | 'volumetric' | 'actual-only' | null;
  shippingType: ShippingType;
  shippingLabel: string;
  containerType: ContainerType;
  containerLabel: string;
  containerCapacityM3: number;
  containerCount: number;
  totalContainerCapacityM3: number;
  utilizationPct: number | null;
  remainingM3: number;
  overCapacity: boolean;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type CbmFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
  height?: string;
  weight?: string;
  quantity?: string;
  volumetricDivisor?: string;
  containerCount?: string;
  packages?: string;
};

let _pkgSeq = 0;
export function newPackageId(): string {
  _pkgSeq += 1;
  return `pkg-${_pkgSeq}-${Date.now()}`;
}

export function createDefaultPackage(
  partial?: Partial<PackageRow>
): PackageRow {
  return {
    id: newPackageId(),
    name: 'Carton',
    length: '50',
    width: '40',
    height: '30',
    lengthUnit: 'cm',
    weight: '20',
    weightUnit: 'kg',
    quantity: '10',
    ...partial,
    id: partial?.id ?? newPackageId(),
  };
}

export function createEmptyInput(): CbmInput {
  const pkg = createDefaultPackage();
  return {
    length: pkg.length,
    width: pkg.width,
    height: pkg.height,
    lengthUnit: pkg.lengthUnit,
    weight: pkg.weight,
    weightUnit: pkg.weightUnit,
    quantity: pkg.quantity,
    multiPackage: false,
    packages: [pkg],
    shippingType: 'air',
    volumetricDivisor: '6000',
    containerType: '20ft',
    containerCount: '1',
  };
}

export function createBlankInput(): CbmInput {
  return {
    length: '',
    width: '',
    height: '',
    lengthUnit: 'cm',
    weight: '',
    weightUnit: 'kg',
    quantity: '',
    multiPackage: false,
    packages: [
      createDefaultPackage({
        name: '',
        length: '',
        width: '',
        height: '',
        weight: '',
        quantity: '',
      }),
    ],
    shippingType: 'air',
    volumetricDivisor: '',
    containerType: '20ft',
    containerCount: '',
  };
}
