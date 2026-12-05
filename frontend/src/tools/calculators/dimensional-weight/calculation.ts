import { CARRIER_RULES, carrierById, type CarrierId } from './carrier-rules';
import {
  DISCLAIMER,
  LENGTH_UNITS,
  MODEL_NOTE,
  WEIGHT_UNITS,
  type CarrierWeightResult,
  type DimensionalWeightResult,
  type LengthUnit,
  type UnitSystem,
  type WeightUnit,
} from './types';

const M_TO_IN = 1 / 0.0254;
const M3_TO_FT3 = 35.3146667;
const KG_TO_LB = 1 / 0.45359237;

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  const fromRow = LENGTH_UNITS.find((u) => u.value === from);
  const toRow = LENGTH_UNITS.find((u) => u.value === to);
  if (!fromRow || !toRow) throw new Error('Unknown length unit');
  return (value * fromRow.toMeters) / toRow.toMeters;
}

export function convertWeight(
  value: number,
  from: WeightUnit,
  to: WeightUnit
): number {
  const fromRow = WEIGHT_UNITS.find((u) => u.value === from);
  const toRow = WEIGHT_UNITS.find((u) => u.value === to);
  if (!fromRow || !toRow) throw new Error('Unknown weight unit');
  return (value * fromRow.toKg) / toRow.toKg;
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  return convertLength(value, unit, 'm');
}

export function weightToKg(value: number, unit: WeightUnit): number {
  return convertWeight(value, unit, 'kg');
}

export function calculatePackageVolume(
  lengthM: number,
  widthM: number,
  heightM: number
): {
  m3: number;
  cm3: number;
  in3: number;
  ft3: number;
} {
  if (!(lengthM > 0) || !(widthM > 0) || !(heightM > 0)) {
    return { m3: NaN, cm3: NaN, in3: NaN, ft3: NaN };
  }
  const m3 = lengthM * widthM * heightM;
  return {
    m3,
    cm3: m3 * 1e6,
    in3: (lengthM * M_TO_IN) * (widthM * M_TO_IN) * (heightM * M_TO_IN),
    ft3: m3 * M3_TO_FT3,
  };
}

/**
 * Dimensional weight = volume ÷ factor.
 * Imperial: in³ / factor → lb. Metric: cm³ / factor → kg.
 */
export function calculateDimensionalWeight(
  volume: number,
  factor: number
): number | null {
  if (!(volume > 0) || !(factor > 0) || !Number.isFinite(factor)) return null;
  return volume / factor;
}

export function applyCarrierRounding(
  value: number,
  roundUp: boolean
): number {
  if (!Number.isFinite(value)) return value;
  if (!roundUp) return value;
  // Ceiling with tiny epsilon so exact integers stay put
  return Math.ceil(value - 1e-12);
}

export function calculateBillableWeight(
  actual: number,
  dimensional: number | null,
  eligible: boolean
): { billable: number; basis: 'actual' | 'dimensional' | 'actual-only' } {
  if (!eligible || dimensional == null) {
    return { billable: actual, basis: 'actual-only' };
  }
  if (dimensional > actual) {
    return { billable: dimensional, basis: 'dimensional' };
  }
  return { billable: actual, basis: 'actual' };
}

export function isUspsEligible(
  lengthM: number,
  widthM: number,
  heightM: number,
  minLongestSideInches: number | null
): { eligible: boolean; note: string } {
  if (minLongestSideInches == null) {
    return { eligible: true, note: 'Dimensional weight always evaluated.' };
  }
  const sidesIn = [
    lengthM * M_TO_IN,
    widthM * M_TO_IN,
    heightM * M_TO_IN,
  ];
  const longest = Math.max(...sidesIn);
  if (longest > minLongestSideInches + 1e-9) {
    return {
      eligible: true,
      note: `Educational gate: longest side ${longest.toFixed(2)} in > ${minLongestSideInches} in — dim weight applied.`,
    };
  }
  return {
    eligible: false,
    note: `Educational gate: longest side ${longest.toFixed(2)} in ≤ ${minLongestSideInches} in — dim weight not applied (actual only). Not a complete USPS tariff check.`,
  };
}

export function calculateCarrierWeight(args: {
  carrierId: CarrierId;
  unitSystem: UnitSystem;
  volumeCm3: number;
  volumeIn3: number;
  lengthM: number;
  widthM: number;
  heightM: number;
  actualKg: number;
  factorOverride: number;
  roundUp: boolean;
}): CarrierWeightResult {
  const rule = carrierById(args.carrierId);
  const factor = args.factorOverride;
  const imperial = args.unitSystem === 'imperial';

  let eligible = true;
  let eligibilityNote = rule.notes;
  if (rule.minLongestSideInchesForDim != null) {
    const gate = isUspsEligible(
      args.lengthM,
      args.widthM,
      args.heightM,
      rule.minLongestSideInchesForDim
    );
    eligible = gate.eligible;
    eligibilityNote = `${gate.note} ${rule.notes}`;
  }

  const rawDim = imperial
    ? calculateDimensionalWeight(args.volumeIn3, factor)
    : calculateDimensionalWeight(args.volumeCm3, factor);

  const dimRounded =
    rawDim != null
      ? applyCarrierRounding(rawDim, args.roundUp)
      : null;

  const actualDisplay = imperial
    ? args.actualKg * KG_TO_LB
    : args.actualKg;
  const actualRounded = applyCarrierRounding(actualDisplay, args.roundUp);

  const bill = calculateBillableWeight(
    actualRounded,
    eligible ? dimRounded : null,
    eligible
  );

  return {
    carrierId: args.carrierId,
    label: rule.label,
    factor,
    factorUnitLabel: imperial ? 'in³ per lb' : 'cm³ per kg',
    eligible,
    eligibilityNote,
    dimensionalWeight: rawDim,
    dimensionalDisplay: eligible ? dimRounded : null,
    actualDisplay: actualRounded,
    billableDisplay: bill.billable,
    billableBasis: bill.basis,
    notes: rule.notes,
  };
}

export function formatNum(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) >= 100) return n.toFixed(1);
  return n.toFixed(digits);
}

export function generateDimensionalWeightResult(args: {
  unitSystem: UnitSystem;
  length: number;
  width: number;
  height: number;
  lengthUnit: LengthUnit;
  actualWeight: number;
  weightUnit: WeightUnit;
  upsFactor: number;
  fedexFactor: number;
  uspsFactor: number;
  roundUp: boolean;
}): DimensionalWeightResult {
  const lengthM = lengthToMeters(args.length, args.lengthUnit);
  const widthM = lengthToMeters(args.width, args.lengthUnit);
  const heightM = lengthToMeters(args.height, args.lengthUnit);
  const vol = calculatePackageVolume(lengthM, widthM, heightM);
  const actualWeightKg = weightToKg(args.actualWeight, args.weightUnit);
  const actualWeightLb = actualWeightKg * KG_TO_LB;

  const factors: Record<CarrierId, number> = {
    ups: args.upsFactor,
    fedex: args.fedexFactor,
    usps: args.uspsFactor,
  };

  const carriers = CARRIER_RULES.map((rule) =>
    calculateCarrierWeight({
      carrierId: rule.id,
      unitSystem: args.unitSystem,
      volumeCm3: vol.cm3,
      volumeIn3: vol.in3,
      lengthM,
      widthM,
      heightM,
      actualKg: actualWeightKg,
      factorOverride: factors[rule.id],
      roundUp: args.roundUp,
    })
  );

  const unit = args.unitSystem === 'imperial' ? 'lb' : 'kg';
  const summaryText = [
    `Vol ${formatNum(vol.cm3, 0)} cm³ / ${formatNum(vol.in3, 1)} in³`,
    ...carriers.map((c) => {
      if (!c.eligible || c.dimensionalDisplay == null) {
        return `${c.label} billable ${formatNum(c.billableDisplay)} ${unit} (actual)`;
      }
      return `${c.label} DIM ${formatNum(c.dimensionalDisplay)} → billable ${formatNum(c.billableDisplay)} ${unit}`;
    }),
  ].join(' · ');

  return {
    unitSystem: args.unitSystem,
    lengthM,
    widthM,
    heightM,
    volumeM3: vol.m3,
    volumeCm3: vol.cm3,
    volumeIn3: vol.in3,
    volumeFt3: vol.ft3,
    actualWeightKg,
    actualWeightLb,
    carriers,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DimensionalWeightResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

/** Convert stored measurement strings when switching unit system. */
export function convertInputForSystemSwitch(args: {
  length: number;
  width: number;
  height: number;
  fromLengthUnit: LengthUnit;
  actualWeight: number;
  fromWeightUnit: WeightUnit;
  toSystem: UnitSystem;
}): {
  length: number;
  width: number;
  height: number;
  lengthUnit: LengthUnit;
  actualWeight: number;
  weightUnit: WeightUnit;
} {
  if (args.toSystem === 'imperial') {
    return {
      length: convertLength(args.length, args.fromLengthUnit, 'in'),
      width: convertLength(args.width, args.fromLengthUnit, 'in'),
      height: convertLength(args.height, args.fromLengthUnit, 'in'),
      lengthUnit: 'in',
      actualWeight: convertWeight(args.actualWeight, args.fromWeightUnit, 'lb'),
      weightUnit: 'lb',
    };
  }
  return {
    length: convertLength(args.length, args.fromLengthUnit, 'cm'),
    width: convertLength(args.width, args.fromLengthUnit, 'cm'),
    height: convertLength(args.height, args.fromLengthUnit, 'cm'),
    lengthUnit: 'cm',
    actualWeight: convertWeight(args.actualWeight, args.fromWeightUnit, 'kg'),
    weightUnit: 'kg',
  };
}
