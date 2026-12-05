/**
 * Flag Calculator | USA — Executive Order 10834 proportions (10:19 hoist:fly).
 * Educational dimensional helper with live SVG preview.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type EditedDimension = 'width' | 'length';

export const LENGTH_UNITS: readonly LengthUnit[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
];

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

/** mm per unit for conversion. */
export const MM_PER: Record<LengthUnit, number> = {
  mm: 1,
  cm: 10,
  m: 1000,
  in: 25.4,
  ft: 304.8,
};

/** Official hoist:fly = 10:19 */
export const OFFICIAL_HOIST = 10;
export const OFFICIAL_FLY = 19;

/** EO 10834 coefficients relative to hoist A = 1.0 */
export const FLAG_COEFF = {
  fly: 1.9,
  unionHoist: 7 / 13,
  unionFly: 0.76,
  stripe: 1 / 13,
  /** Vertical spacing between star rows (E, F) */
  starRowGap: 0.054,
  /** Horizontal spacing between stars (G, H) */
  starColGap: 0.063,
  /** Star diameter (K) */
  starDiameter: 0.0616,
} as const;

export const MODEL_NOTE =
  'Proportions follow U.S. flag specifications associated with Executive Order 10834: hoist:fly = 10:19, thirteen equal stripes, union hoist 7/13 of flag hoist, union fly 0.76 of hoist (2/5 of fly). Star diameter and spacing use EO coefficients relative to hoist. Custom width/length are accepted; derived parts use the entered dimensions.';

export const DISCLAIMER =
  'Educational flag proportion tool—not a substitute for manufacturing specs, Flag Code legal advice, or official government drawings.';

export const GUIDANCE_NOTE =
  'Enter flag height (width/hoist) or length (fly). With ratio lock on, the other side follows 10:19. Unlock to enter custom proportions. Toggle proportion coefficients for EO reference factors.';

export interface FlagInput {
  dimensionsOpen: boolean;
  unionOpen: boolean;
  width: string;
  length: string;
  unit: LengthUnit;
  lastEdited: EditedDimension;
  /** When true, editing one side updates the other to 10:19. */
  lockRatio: boolean;
  showCoefficients: boolean;
}

export interface FlagResult {
  width: number;
  length: number;
  unit: LengthUnit;
  stripeHeight: number;
  unionHeight: number;
  unionLength: number;
  starDiameter: number;
  starRowGap: number;
  starColGap: number;
  aspectRatio: number;
  officialRatio: number;
  ratioMatchesOfficial: boolean;
  proportionCoefficient: number;
  starRows: readonly number[];
  formulaLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type FlagFieldErrors = {
  form?: string;
  width?: string;
  length?: string;
};

export function createEmptyInput(): FlagInput {
  return {
    dimensionsOpen: true,
    unionOpen: true,
    width: '10',
    length: '19',
    unit: 'in',
    lastEdited: 'width',
    lockRatio: true,
    showCoefficients: false,
  };
}

export function createBlankInput(): FlagInput {
  return {
    ...createEmptyInput(),
    width: '',
    length: '',
    showCoefficients: false,
  };
}
