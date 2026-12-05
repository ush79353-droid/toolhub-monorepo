/**
 * Container Loading Calculator — axis-aligned orientation packing + payload checks.
 * Estimates only; not a guaranteed optimal 3D packing solution.
 */

export const MODEL_NOTE =
  'Container & package volumes use L×W×H after converting to meters. Physical capacity evaluates up to six axis-aligned orientations (floor along each axis) and picks the densest. Multi-package mode uses a greedy free-space heuristic—not proven optimal. Volume÷package volume is only a theoretical upper bound. Payload (kg) is separate from internal volume.';

export const DISCLAIMER =
  'Planning estimates only. Internal dimensions and payloads vary by manufacturer. Packing efficiency, dunnage, and handling rules can reduce real capacity. This tool does not guarantee an optimal load plan.';

export const GUIDANCE_NOTE =
  'Pick a container (or enter custom internals), enter package L×W×H and optional qty/weight, then review arrangement counts, utilization, and payload.';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type WeightUnit = 'kg' | 'g' | 'lb';

export type ContainerPreset =
  | '20ft'
  | '40ft'
  | '40hc'
  | '45hc'
  | '20pw'
  | '40pw'
  | 'custom';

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

/** Approximate internal dims & payloads — manufacturer models vary. */
export const CONTAINER_PRESETS: readonly {
  value: ContainerPreset;
  label: string;
  lengthM: number;
  widthM: number;
  heightM: number;
  /** Approx. max payload kg (cargo), not tare. */
  payloadKg: number;
  note: string;
}[] = [
  {
    value: '20ft',
    label: 'Standard 20ft',
    lengthM: 5.9,
    widthM: 2.35,
    heightM: 2.39,
    payloadKg: 21700,
    note: 'Approx. internals; payload ~21.7 t',
  },
  {
    value: '40ft',
    label: 'Standard 40ft',
    lengthM: 12.03,
    widthM: 2.35,
    heightM: 2.39,
    payloadKg: 26500,
    note: 'Approx. internals; payload ~26.5 t',
  },
  {
    value: '40hc',
    label: 'Standard 40ft High Cube',
    lengthM: 12.03,
    widthM: 2.35,
    heightM: 2.69,
    payloadKg: 26500,
    note: 'Taller interior (~2.69 m)',
  },
  {
    value: '45hc',
    label: 'Standard 45ft High Cube',
    lengthM: 13.56,
    widthM: 2.35,
    heightM: 2.69,
    payloadKg: 27500,
    note: 'Longer HC; specs vary',
  },
  {
    value: '20pw',
    label: 'Pallet Wide 20ft',
    lengthM: 5.9,
    widthM: 2.45,
    heightM: 2.39,
    payloadKg: 21000,
    note: 'Wider ~2.45 m; uncommon variant—verify equipment',
  },
  {
    value: '40pw',
    label: 'Pallet Wide 40ft',
    lengthM: 12.03,
    widthM: 2.45,
    heightM: 2.39,
    payloadKg: 26000,
    note: 'Wider ~2.45 m; uncommon variant—verify equipment',
  },
  {
    value: 'custom',
    label: 'Custom Container',
    lengthM: 5.9,
    widthM: 2.35,
    heightM: 2.39,
    payloadKg: 20000,
    note: 'Enter your own internal dimensions & payload',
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
  /** If true, only keep original L×W×H axis (no permute). */
  lockOrientation: boolean;
  stackable: boolean;
  maxStackLayers: string;
}

export interface ContainerLoadingInput {
  containerPreset: ContainerPreset;
  containerLength: string;
  containerWidth: string;
  containerHeight: string;
  containerLengthUnit: LengthUnit;
  payloadKg: string;
  multiPackage: boolean;
  /** Single-package fields */
  length: string;
  width: string;
  height: string;
  lengthUnit: LengthUnit;
  weight: string;
  weightUnit: WeightUnit;
  quantity: string;
  lockOrientation: boolean;
  stackable: boolean;
  maxStackLayers: string;
  packages: PackageRow[];
}

export interface OrientationResult {
  label: string;
  alongL: number;
  alongW: number;
  alongH: number;
  total: number;
  pkgL: number;
  pkgW: number;
  pkgH: number;
}

export interface PackageLoadResult {
  id: string;
  name: string;
  volumeM3: number;
  requested: number;
  loaded: number;
  unloaded: number;
  theoreticalMax: number;
  arrangement: OrientationResult | null;
  weightKgEach: number;
  totalWeightKg: number;
}

export interface ContainerLoadingResult {
  containerLabel: string;
  containerLengthM: number;
  containerWidthM: number;
  containerHeightM: number;
  containerVolumeM3: number;
  containerVolumeFt3: number;
  payloadLimitKg: number | null;
  packages: PackageLoadResult[];
  totalLoaded: number;
  totalRequested: number;
  totalUnloaded: number;
  usedVolumeM3: number;
  remainingVolumeM3: number;
  utilizationPct: number | null;
  theoreticalVolumeCap: number | null;
  totalCargoWeightKg: number;
  remainingPayloadKg: number | null;
  overPayload: boolean;
  packingNote: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ClFieldErrors = {
  form?: string;
  containerLength?: string;
  containerWidth?: string;
  containerHeight?: string;
  payloadKg?: string;
  length?: string;
  width?: string;
  height?: string;
  weight?: string;
  quantity?: string;
  maxStackLayers?: string;
  packages?: string;
};

let _seq = 0;
export function newPackageId(): string {
  _seq += 1;
  return `cl-${_seq}-${Date.now()}`;
}

export function createDefaultPackage(
  partial?: Partial<PackageRow>
): PackageRow {
  return {
    id: newPackageId(),
    name: 'Carton',
    length: '40',
    width: '30',
    height: '25',
    lengthUnit: 'cm',
    weight: '10',
    weightUnit: 'kg',
    quantity: '100',
    lockOrientation: false,
    stackable: true,
    maxStackLayers: '',
    ...partial,
    id: partial?.id ?? newPackageId(),
  };
}

export function presetById(id: ContainerPreset) {
  return CONTAINER_PRESETS.find((c) => c.value === id) ?? CONTAINER_PRESETS[0]!;
}

export function createEmptyInput(
  preset: ContainerPreset = '20ft'
): ContainerLoadingInput {
  const c = presetById(preset);
  const pkg = createDefaultPackage();
  return {
    containerPreset: preset,
    containerLength: String(c.lengthM),
    containerWidth: String(c.widthM),
    containerHeight: String(c.heightM),
    containerLengthUnit: 'm',
    payloadKg: String(c.payloadKg),
    multiPackage: false,
    length: pkg.length,
    width: pkg.width,
    height: pkg.height,
    lengthUnit: pkg.lengthUnit,
    weight: pkg.weight,
    weightUnit: pkg.weightUnit,
    quantity: pkg.quantity,
    lockOrientation: false,
    stackable: true,
    maxStackLayers: '',
    packages: [pkg],
  };
}

export function createBlankInput(): ContainerLoadingInput {
  return {
    containerPreset: 'custom',
    containerLength: '',
    containerWidth: '',
    containerHeight: '',
    containerLengthUnit: 'm',
    payloadKg: '',
    multiPackage: false,
    length: '',
    width: '',
    height: '',
    lengthUnit: 'cm',
    weight: '',
    weightUnit: 'kg',
    quantity: '',
    lockOrientation: false,
    stackable: true,
    maxStackLayers: '',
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
  };
}
