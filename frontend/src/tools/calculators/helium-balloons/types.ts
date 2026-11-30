/**
 * Helium Balloons Calculator — buoyancy / Archimedes net lift (educational).
 * Not a flight-operations, person-lifting, or aviation safety tool.
 */

export type BalloonShape = 'sphere' | 'ellipsoid' | 'custom';
export type LiftingGas = 'helium' | 'hydrogen' | 'nitrogen' | 'custom';
export type MassUnit = 'mg' | 'g' | 'kg' | 'oz' | 'lb';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type VolumeUnit = 'L' | 'cm3' | 'm3' | 'ft3' | 'gal';

export const MASS_UNIT_LABELS: Record<MassUnit, string> = {
  mg: 'mg',
  g: 'g',
  kg: 'kg',
  oz: 'oz',
  lb: 'lb',
};

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const VOLUME_UNIT_LABELS: Record<VolumeUnit, string> = {
  L: 'L',
  cm3: 'cm³',
  m3: 'm³',
  ft3: 'ft³',
  gal: 'US gal',
};

export const SHAPE_LABELS: Record<BalloonShape, string> = {
  sphere: 'Sphere',
  ellipsoid: 'Ellipsoid',
  custom: 'Custom volume',
};

export const GAS_LABELS: Record<LiftingGas, string> = {
  helium: 'Helium',
  hydrogen: 'Hydrogen',
  nitrogen: 'Nitrogen',
  custom: 'Custom density',
};

/** Nominal latex party-balloon diameters (inches) — idealized spheres. */
export const BALLOON_SIZE_PRESETS_IN = [
  9, 10, 11, 12, 14, 16, 18, 24, 36,
] as const;

export const MODEL_NOTE =
  'Educational buoyancy model at reference dry-air/gas densities (~15 °C, 101.325 kPa) unless you override environment. Idealized geometry; real balloons are not perfect spheres and fill volumes vary. Not a person-lifting, aviation, or release-operations guide — large lift systems can be dangerous.';

export const SAFETY_NOTE =
  'Do not use this tool to plan human flight, tethered person lifts, or free balloon releases. Hydrogen is flammable and is not recommended for casual balloon use.';

export interface HeliumBalloonsInput {
  payload: string;
  payloadUnit: MassUnit;
  useLiftMargin: boolean;
  liftMarginPct: string;
  shape: BalloonShape;
  sizePresetIn: string; // '' = custom diameter
  diameter: string;
  diameterUnit: LengthUnit;
  axisA: string;
  axisB: string;
  axisC: string;
  axisUnit: LengthUnit;
  customVolume: string;
  customVolumeUnit: VolumeUnit;
  envelopeMass: string;
  envelopeUnit: MassUnit;
  attachmentMass: string;
  attachmentUnit: MassUnit;
  gas: LiftingGas;
  customGasDensity: string;
  advancedOpen: boolean;
  useCustomAirDensity: boolean;
  airDensity: string;
  airTempC: string;
  airPressureKPa: string;
  resultMassUnit: MassUnit;
  resultVolumeUnit: VolumeUnit;
}

export interface HeliumBalloonsResult {
  balloonVolumeM3: number;
  buoyantForceN: number;
  gasMassKg: number;
  displacedAirMassKg: number;
  grossLiftKg: number;
  envelopePlusAttachmentKg: number;
  netLiftPerBalloonKg: number;
  effectiveLiftPerBalloonKg: number;
  requiredBalloonCount: number | null;
  totalGasVolumeM3: number | null;
  totalNetLiftKg: number | null;
  excessLiftKg: number | null;
  canLiftPayload: boolean;
  airDensityKgM3: number;
  gasDensityKgM3: number;
  payloadKg: number;
  liftMarginFraction: number;
  impossibleReason: string | null;
  modelNote: string;
  safetyNote: string;
  warnings: string[];
  assumptions: string[];
  altitudeNote: string;
}

export type HeliumBalloonsFieldErrors = Partial<
  Record<
    | 'form'
    | 'payload'
    | 'liftMarginPct'
    | 'diameter'
    | 'axisA'
    | 'axisB'
    | 'axisC'
    | 'customVolume'
    | 'envelopeMass'
    | 'attachmentMass'
    | 'customGasDensity'
    | 'airDensity'
    | 'airTempC'
    | 'airPressureKPa',
    string
  >
>;

/** Demo: 1 kg payload, 1 m sphere helium, 50 g envelope. */
export function createEmptyInput(): HeliumBalloonsInput {
  return {
    payload: '1',
    payloadUnit: 'kg',
    useLiftMargin: false,
    liftMarginPct: '10',
    shape: 'sphere',
    sizePresetIn: '',
    diameter: '1',
    diameterUnit: 'm',
    axisA: '0.5',
    axisB: '0.5',
    axisC: '0.5',
    axisUnit: 'm',
    customVolume: '500',
    customVolumeUnit: 'L',
    envelopeMass: '50',
    envelopeUnit: 'g',
    attachmentMass: '0',
    attachmentUnit: 'g',
    gas: 'helium',
    customGasDensity: '0.2',
    advancedOpen: false,
    useCustomAirDensity: false,
    airDensity: '1.225',
    airTempC: '15',
    airPressureKPa: '101.325',
    resultMassUnit: 'kg',
    resultVolumeUnit: 'm3',
  };
}

export function createBlankInput(): HeliumBalloonsInput {
  return {
    ...createEmptyInput(),
    payload: '',
    liftMarginPct: '',
    diameter: '',
    axisA: '',
    axisB: '',
    axisC: '',
    customVolume: '',
    envelopeMass: '',
    attachmentMass: '',
    customGasDensity: '',
    airDensity: '',
    airTempC: '',
    airPressureKPa: '',
  };
}

export const EXAMPLE_PRESETS = [
  {
    id: 'ex1',
    label: '1 m helium sphere',
    patch: {
      payload: '1',
      payloadUnit: 'kg' as const,
      shape: 'sphere' as const,
      sizePresetIn: '',
      diameter: '1',
      diameterUnit: 'm' as const,
      envelopeMass: '50',
      envelopeUnit: 'g' as const,
      attachmentMass: '0',
      gas: 'helium' as const,
    },
  },
  {
    id: 'ex2',
    label: '11″ party balloon',
    patch: {
      payload: '100',
      payloadUnit: 'g' as const,
      shape: 'sphere' as const,
      sizePresetIn: '11',
      diameter: '11',
      diameterUnit: 'in' as const,
      envelopeMass: '3',
      envelopeUnit: 'g' as const,
      attachmentMass: '1',
      attachmentUnit: 'g' as const,
      gas: 'helium' as const,
    },
  },
  {
    id: 'ex3',
    label: '36″ foil-style',
    patch: {
      payload: '500',
      payloadUnit: 'g' as const,
      shape: 'sphere' as const,
      sizePresetIn: '36',
      diameter: '36',
      diameterUnit: 'in' as const,
      envelopeMass: '20',
      envelopeUnit: 'g' as const,
      gas: 'helium' as const,
    },
  },
] as const;
