/**
 * Hammock Hang Calculator — simplified symmetrical geometry + static tension.
 * Planning estimate only — not a certified rigging or safety rating tool.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type MassUnit = 'lb' | 'kg';
export type ForceUnit = 'N' | 'lbf';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const MASS_UNIT_LABELS: Record<MassUnit, string> = {
  lb: 'lb',
  kg: 'kg',
};

export const FORCE_UNIT_LABELS: Record<ForceUnit, string> = {
  N: 'N',
  lbf: 'lbf',
};

export const MODEL_NOTE =
  'Symmetrical equal-anchor model. Sag from ridgeline to lowest point uses √((L/2)²−(R/2)²). Static tension T = W/(2·sin θ) ignores movement and shock loads — not a safe working load.';

export interface HammockHangInput {
  anchorDistance: string;
  anchorDistanceUnit: LengthUnit;
  preferredSitHeight: string;
  sitHeightUnit: LengthUnit;
  occupantWeight: string;
  weightUnit: MassUnit;
  hammockLength: string;
  hammockLengthUnit: LengthUnit;
  ridgelineLength: string;
  ridgelineLengthUnit: LengthUnit;
  hangAngleDeg: string;
  forceUnit: ForceUnit;
  resultLengthUnit: LengthUnit;
  tensionCompareOpen: boolean;
}

export interface TensionCompareRow {
  angleDeg: number;
  tensionN: number;
}

export interface HammockHangResult {
  ridgelineRatio: number;
  ridgelineRatioPct: number;
  horizontalSuspensionM: number;
  suspensionLengthM: number;
  suspensionVerticalDropM: number;
  estimatedSagOffsetM: number;
  anchorHeightM: number;
  estimatedSitHeightM: number;
  weightForceN: number;
  suspensionTensionN: number;
  verticalLoadPerSideN: number;
  hangAngleDeg: number;
  geometryValid: boolean;
  tensionCompare: TensionCompareRow[];
  modelNote: string;
  warnings: string[];
  assumptions: string[];
}

export type HammockHangFieldErrors = Partial<
  Record<
    | 'form'
    | 'anchorDistance'
    | 'preferredSitHeight'
    | 'occupantWeight'
    | 'hammockLength'
    | 'ridgelineLength'
    | 'hangAngleDeg',
    string
  >
>;

/** Defaults: 15 ft, 18 in, 180 lb, 10 ft, 8.3 ft, 30°. */
export function createEmptyInput(): HammockHangInput {
  return {
    anchorDistance: '15',
    anchorDistanceUnit: 'ft',
    preferredSitHeight: '18',
    sitHeightUnit: 'in',
    occupantWeight: '180',
    weightUnit: 'lb',
    hammockLength: '10',
    hammockLengthUnit: 'ft',
    ridgelineLength: '8.3',
    ridgelineLengthUnit: 'ft',
    hangAngleDeg: '30',
    forceUnit: 'lbf',
    resultLengthUnit: 'ft',
    tensionCompareOpen: true,
  };
}

export function createBlankInput(): HammockHangInput {
  return {
    ...createEmptyInput(),
    anchorDistance: '',
    preferredSitHeight: '',
    occupantWeight: '',
    hammockLength: '',
    ridgelineLength: '',
    hangAngleDeg: '',
    tensionCompareOpen: false,
  };
}

export const EXAMPLE_PRESETS = [
  {
    id: 'ex1',
    label: '15 ft @ 30°',
    patch: {
      anchorDistance: '15',
      hangAngleDeg: '30',
      ridgelineLength: '8.3',
      hammockLength: '10',
    },
  },
  {
    id: 'ex2',
    label: 'Metric 4.5 m',
    patch: {
      anchorDistance: '4.5',
      anchorDistanceUnit: 'm' as const,
      hammockLength: '3',
      hammockLengthUnit: 'm' as const,
      ridgelineLength: '2.5',
      ridgelineLengthUnit: 'm' as const,
      preferredSitHeight: '45',
      sitHeightUnit: 'cm' as const,
      occupantWeight: '80',
      weightUnit: 'kg' as const,
      hangAngleDeg: '30',
      resultLengthUnit: 'm' as const,
      forceUnit: 'N' as const,
    },
  },
] as const;
