import { calculateDrywall } from './calculation';
import {
  PANEL_OPTIONS,
  type DrywallFieldErrors,
  type DrywallInput,
  type DrywallResult,
} from './types';

export interface DrywallValidation {
  isValid: boolean;
  errors: DrywallFieldErrors;
  result: DrywallResult | null;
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

export function validateDrywallInput(input: DrywallInput): DrywallValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const H = parseNum(input.heightM);
  if (L.blank && W.blank && H.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: DrywallFieldErrors = {};

  const requirePos = (
    key: keyof DrywallInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
    if (
      parsed.blank ||
      parsed.invalid ||
      parsed.value === null ||
      !(parsed.value > 0)
    ) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const requireNonNegInt = (
    key: keyof DrywallInput,
    parsed: ReturnType<typeof parseNum>,
    allowBlankZero = true,
  ) => {
    if (parsed.blank) return allowBlankZero ? 0 : null;
    if (
      parsed.invalid ||
      parsed.value === null ||
      parsed.value < 0 ||
      !Number.isInteger(parsed.value)
    ) {
      errors[key] = 'Enter a non-negative whole number.';
      return null;
    }
    return parsed.value;
  };

  const length = requirePos('lengthM', L, 'length');
  const width = requirePos('widthM', W, 'width');
  const height = requirePos('heightM', H, 'height');

  let slopeBase = 0;
  let slopeHeight = 0;
  let slopeCount = 0;
  if (input.showSloped) {
    const b = parseNum(input.slopeBaseM);
    const h = parseNum(input.slopeHeightM);
    if (!b.blank || !h.blank || !parseNum(input.slopeCount).blank) {
      slopeBase = requirePos('slopeBaseM', b, 'slope base') ?? 0;
      slopeHeight = requirePos('slopeHeightM', h, 'slope height') ?? 0;
      slopeCount =
        requireNonNegInt('slopeCount', parseNum(input.slopeCount), false) ??
        0;
      if (slopeCount !== null && !(slopeCount > 0)) {
        errors.slopeCount = 'Enter a positive triangle count.';
      }
    }
  }

  let doorCount = 0;
  let doorH = 200;
  let doorW = 90;
  let winCount = 0;
  let winH = 120;
  let winW = 90;
  if (input.showOpenings) {
    doorCount = requireNonNegInt('doorCount', parseNum(input.doorCount)) ?? 0;
    winCount =
      requireNonNegInt('windowCount', parseNum(input.windowCount)) ?? 0;
    if (doorCount > 0) {
      doorH =
        requirePos('doorHeightCm', parseNum(input.doorHeightCm), 'door height') ??
        0;
      doorW =
        requirePos('doorWidthCm', parseNum(input.doorWidthCm), 'door width') ??
        0;
    }
    if (winCount > 0) {
      winH =
        requirePos(
          'windowHeightCm',
          parseNum(input.windowHeightCm),
          'window height',
        ) ?? 0;
      winW =
        requirePos(
          'windowWidthCm',
          parseNum(input.windowWidthCm),
          'window width',
        ) ?? 0;
    }
  }

  let panelAreaM2: number | null = null;
  if (input.panelKey === '') {
    errors.panelKey = 'Select a drywall panel size.';
  } else if (input.panelKey === 'custom') {
    const pl = requirePos(
      'customPanelLengthM',
      parseNum(input.customPanelLengthM),
      'panel length',
    );
    const pw = requirePos(
      'customPanelWidthM',
      parseNum(input.customPanelWidthM),
      'panel width',
    );
    if (pl !== null && pw !== null) panelAreaM2 = pl * pw;
  } else {
    const opt = PANEL_OPTIONS.find((p) => p.key === input.panelKey);
    if (!opt) errors.panelKey = 'Select a drywall panel size.';
    else panelAreaM2 = opt.areaM2;
  }

  const wasteParsed = parseNum(input.wastePercent);
  let waste = 0;
  if (wasteParsed.blank) waste = 0;
  else if (
    wasteParsed.invalid ||
    wasteParsed.value === null ||
    wasteParsed.value < 0
  ) {
    errors.wastePercent = 'Enter a non-negative waste percent.';
  } else {
    waste = wasteParsed.value;
  }

  const cost = parseNum(input.costPerPanel);
  let costPerPanel: number | null = null;
  if (!cost.blank) {
    if (cost.invalid || cost.value === null || cost.value < 0) {
      errors.costPerPanel = 'Enter a non-negative cost.';
    } else {
      costPerPanel = cost.value;
    }
  }

  if (Object.keys(errors).length > 0 || panelAreaM2 === null) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDrywall({
      lengthM: length!,
      widthM: width!,
      heightM: height!,
      includeCeiling: input.includeCeiling === 'yes',
      slopeBaseM: slopeBase,
      slopeHeightM: slopeHeight,
      slopeCount,
      doorCount,
      doorHeightCm: doorH,
      doorWidthCm: doorW,
      windowCount: winCount,
      windowHeightCm: winH,
      windowWidthCm: winW,
      panelAreaM2,
      wastePercent: waste,
      costPerPanel,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate drywall.',
      },
      result: null,
    };
  }
}
