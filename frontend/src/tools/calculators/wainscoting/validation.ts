import { calculateWainscoting } from './calculation';
import type {
  WainscotingFieldErrors,
  WainscotingInput,
  WainscotingResult,
} from './types';

export interface WainscotingValidation {
  isValid: boolean;
  errors: WainscotingFieldErrors;
  result: WainscotingResult | null;
  derived: Partial<WainscotingInput>;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateWainscotingInput(
  input: WainscotingInput,
): WainscotingValidation {
  const fields = [
    input.wallLengthM,
    input.panels,
    input.spacingCm,
    input.panelWidthCm,
    input.chairRailHeightCm,
    input.panelHeightCm,
  ];
  if (fields.every((f) => f.trim() === '')) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: WainscotingFieldErrors = {};
  const opt = (raw: string): number | null => {
    const p = parseNum(raw);
    if (p.blank) return null;
    if (p.invalid || p.value === null) return null;
    return p.value;
  };

  const end = parseNum(input.endMarginCm);
  const endMarginCm =
    end.blank || end.value === null ? 0 : end.value;
  if (!end.blank && (end.invalid || endMarginCm < 0)) {
    errors.endMarginCm = 'End margin cannot be negative.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null, derived: {} };
  }

  try {
    const result = calculateWainscoting({
      type: input.type,
      wallLengthM: opt(input.wallLengthM),
      panels: opt(input.panels),
      spacingCm: opt(input.spacingCm),
      panelWidthCm: opt(input.panelWidthCm),
      endMarginCm,
      chairRailHeightCm: opt(input.chairRailHeightCm),
      capDepthCm: opt(input.capDepthCm),
      topMarginCm: opt(input.topMarginCm),
      bottomMarginCm: opt(input.bottomMarginCm),
      baseboardCm: opt(input.baseboardCm),
      panelHeightCm: opt(input.panelHeightCm),
    });
    return {
      isValid: true,
      errors: {},
      result,
      derived: {
        wallLengthM: String(result.wallLengthM),
        panels: String(result.panels),
        spacingCm: String(result.spacingCm),
        panelWidthCm: String(result.panelWidthCm),
        chairRailHeightCm: String(result.chairRailHeightCm),
        capDepthCm: String(result.capDepthCm),
        topMarginCm: String(result.topMarginCm),
        bottomMarginCm: String(result.bottomMarginCm),
        baseboardCm: String(result.baseboardCm),
        panelHeightCm: String(result.panelHeightCm),
      },
    };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
      derived: {},
    };
  }
}
