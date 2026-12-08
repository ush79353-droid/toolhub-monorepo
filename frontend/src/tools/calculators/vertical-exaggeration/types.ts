/**
 * Vertical Exaggeration Calculator — VS/HS map scales → VE = VS/HS.
 */

export type VeKind = 'exaggeration' | 'equal' | 'compression';

export const EQUAL_TOLERANCE = 1e-9;

export const MODEL_NOTE =
  'VE = VS / HS after normalizing each scale to a decimal representative fraction (1/N → 1÷N). VE>1 exaggerated, VE=1 equal, VE<1 compressed.';

export const DISCLAIMER =
  'Map-scale planning aid only. Confirm units and projection conventions with your GIS/cartography workflow before publishing figures.';

export const GUIDANCE_NOTE =
  'Enter scales as a fraction (1/200), a decimal (0.005), or a denominator (200 → 1/200).';

export interface ParsedScale {
  raw: string;
  value: number;
  numerator: number;
  denominator: number;
  /** How the input was interpreted. */
  form: 'fraction' | 'decimal' | 'denominator';
}

export interface VerticalExaggerationInput {
  verticalScale: string;
  horizontalScale: string;
  showScaleDetails: boolean;
}

export interface VerticalExaggerationResult {
  vertical: ParsedScale;
  horizontal: ParsedScale;
  ve: number;
  veLabel: string;
  kind: VeKind;
  kindLabel: string;
  interpretation: string;
  summaryText: string;
  explanation: string;
}

export interface VerticalExaggerationFieldErrors {
  form?: string;
  verticalScale?: string;
  horizontalScale?: string;
}

export function createDefaultInput(): VerticalExaggerationInput {
  return {
    verticalScale: '1/200',
    horizontalScale: '1/4000',
    showScaleDetails: false,
  };
}

export function createEmptyInput(): VerticalExaggerationInput {
  return createDefaultInput();
}

export function createBlankInput(): VerticalExaggerationInput {
  return {
    verticalScale: '',
    horizontalScale: '',
    showScaleDetails: false,
  };
}
