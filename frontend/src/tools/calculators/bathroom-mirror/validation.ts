import {
  calculateMirrorLayout,
  convertLengthToMm,
} from './calculation';
import type {
  BathroomMirrorFieldErrors,
  BathroomMirrorInput,
  BathroomMirrorResult,
} from './types';
import {
  DEFAULT_ASPECT_RATIO,
  DEFAULT_CEILING_CLEARANCE_IN,
  DEFAULT_DOUBLE_GAP_IN,
  DEFAULT_SIDE_MARGIN_IN,
  DEFAULT_VANITY_GAP_IN,
} from './types';

export interface BathroomMirrorValidation {
  isValid: boolean;
  errors: BathroomMirrorFieldErrors;
  result: BathroomMirrorResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateBathroomMirrorInputs(
  input: BathroomMirrorInput,
): BathroomMirrorValidation {
  const errors: BathroomMirrorFieldErrors = {};
  const unit = input.unit;

  const vw = parseNumber(input.vanityWidth);
  if (vw.blank) errors.vanityWidth = 'Enter vanity width.';
  else if (vw.invalid || vw.value === null)
    errors.vanityWidth = 'Enter a valid vanity width.';
  else if (!(vw.value > 0)) errors.vanityWidth = 'Vanity width must be positive.';

  const vh = parseNumber(input.vanityHeight);
  if (vh.blank) errors.vanityHeight = 'Enter vanity height.';
  else if (vh.invalid || vh.value === null)
    errors.vanityHeight = 'Enter a valid vanity height.';
  else if (!(vh.value > 0))
    errors.vanityHeight = 'Vanity height must be positive.';

  const ch = parseNumber(input.ceilingHeight);
  if (ch.blank) errors.ceilingHeight = 'Enter ceiling height.';
  else if (ch.invalid || ch.value === null)
    errors.ceilingHeight = 'Enter a valid ceiling height.';
  else if (!(ch.value > 0))
    errors.ceilingHeight = 'Ceiling height must be positive.';

  const sm = parseNumber(input.sideMargin);
  let sideMargin = DEFAULT_SIDE_MARGIN_IN;
  if (!sm.blank) {
    if (sm.invalid || sm.value === null)
      errors.sideMargin = 'Enter a valid side margin.';
    else if (sm.value < 0) errors.sideMargin = 'Side margin cannot be negative.';
    else sideMargin = sm.value;
  } else if (input.showAdvanced) {
    errors.sideMargin = 'Enter side margin.';
  }

  const vg = parseNumber(input.vanityGap);
  let vanityGap = DEFAULT_VANITY_GAP_IN;
  if (!vg.blank) {
    if (vg.invalid || vg.value === null)
      errors.vanityGap = 'Enter a valid gap above vanity.';
    else if (vg.value < 0) errors.vanityGap = 'Gap cannot be negative.';
    else vanityGap = vg.value;
  }

  const cc = parseNumber(input.ceilingClearance);
  let ceilingClearance = DEFAULT_CEILING_CLEARANCE_IN;
  if (!cc.blank) {
    if (cc.invalid || cc.value === null)
      errors.ceilingClearance = 'Enter a valid ceiling clearance.';
    else if (cc.value < 0)
      errors.ceilingClearance = 'Clearance cannot be negative.';
    else ceilingClearance = cc.value;
  }

  const ar = parseNumber(input.preferredAspectRatio);
  let aspect = DEFAULT_ASPECT_RATIO;
  if (!ar.blank) {
    if (ar.invalid || ar.value === null)
      errors.preferredAspectRatio = 'Enter a valid aspect ratio.';
    else if (!(ar.value > 0) || ar.value > 5)
      errors.preferredAspectRatio = 'Aspect ratio must be between 0 and 5.';
    else aspect = ar.value;
  }

  const dg = parseNumber(input.doubleMirrorGap);
  let doubleGap = DEFAULT_DOUBLE_GAP_IN;
  if (input.mirrorType === 'double') {
    if (dg.blank && input.showAdvanced) {
      errors.doubleMirrorGap = 'Enter gap between mirrors.';
    } else if (!dg.blank) {
      if (dg.invalid || dg.value === null)
        errors.doubleMirrorGap = 'Enter a valid mirror gap.';
      else if (dg.value < 0)
        errors.doubleMirrorGap = 'Mirror gap cannot be negative.';
      else doubleGap = dg.value;
    }
  }

  let minW: number | null = null;
  let maxW: number | null = null;
  const minP = parseNumber(input.minMirrorWidth);
  if (!minP.blank) {
    if (minP.invalid || minP.value === null || minP.value < 0)
      errors.minMirrorWidth = 'Enter a valid minimum width.';
    else minW = minP.value;
  }
  const maxP = parseNumber(input.maxMirrorWidth);
  if (!maxP.blank) {
    if (maxP.invalid || maxP.value === null || maxP.value < 0)
      errors.maxMirrorWidth = 'Enter a valid maximum width.';
    else maxW = maxP.value;
  }
  if (minW != null && maxW != null && minW > maxW) {
    errors.maxMirrorWidth = 'Maximum width must be ≥ minimum width.';
  }

  let manualWidthMm: number | null = null;
  let manualHeightMm: number | null = null;
  let manualDiameterMm: number | null = null;
  if (input.useManual) {
    if (
      input.mirrorType === 'circular' ||
      (input.mirrorType === 'double' &&
        input.doubleMirrorShape === 'circular')
    ) {
      const d = parseNumber(input.manualDiameter);
      if (d.blank) errors.manualDiameter = 'Enter manual diameter.';
      else if (d.invalid || d.value === null || !(d.value > 0))
        errors.manualDiameter = 'Enter a valid diameter.';
      else manualDiameterMm = convertLengthToMm(d.value, unit);
    } else {
      const w = parseNumber(input.manualWidth);
      const h = parseNumber(input.manualHeight);
      if (w.blank) errors.manualWidth = 'Enter manual width.';
      else if (w.invalid || w.value === null || !(w.value > 0))
        errors.manualWidth = 'Enter a valid width.';
      else manualWidthMm = convertLengthToMm(w.value, unit);
      if (h.blank) errors.manualHeight = 'Enter manual height.';
      else if (h.invalid || h.value === null || !(h.value > 0))
        errors.manualHeight = 'Enter a valid height.';
      else manualHeightMm = convertLengthToMm(h.value, unit);
    }
  }

  let sinkCenters: number[] | null = null;
  if (input.sinkCenters.trim()) {
    const parts = input.sinkCenters.split(',').map((s) => s.trim());
    const vals: number[] = [];
    for (const part of parts) {
      const n = Number(part);
      if (!Number.isFinite(n) || n < 0 || n > 1) {
        errors.sinkCenters =
          'Sink centers must be comma-separated fractions between 0 and 1.';
        break;
      }
      vals.push(n);
    }
    if (!errors.sinkCenters) {
      if (input.mirrorType === 'double' && vals.length !== 2) {
        errors.sinkCenters = 'Provide two sink-center fractions for double vanity.';
      } else if (input.mirrorType !== 'double' && vals.length !== 1) {
        errors.sinkCenters = 'Provide one sink-center fraction, or leave blank.';
      } else {
        sinkCenters = vals;
      }
    }
  }

  if (
    !errors.vanityHeight &&
    !errors.ceilingHeight &&
    vh.value != null &&
    ch.value != null &&
    convertLengthToMm(ch.value, unit) <= convertLengthToMm(vh.value, unit)
  ) {
    errors.ceilingHeight = 'Ceiling height must be greater than vanity height.';
  }

  if (
    !errors.vanityWidth &&
    !errors.sideMargin &&
    vw.value != null &&
    convertLengthToMm(vw.value, unit) <=
      2 * convertLengthToMm(sideMargin, unit)
  ) {
    errors.sideMargin = 'Side margins are too large for this vanity width.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateMirrorLayout({
    mirrorType: input.mirrorType,
    doubleMirrorShape: input.doubleMirrorShape,
    unit,
    vanityWidthMm: convertLengthToMm(vw.value!, unit),
    vanityHeightMm: convertLengthToMm(vh.value!, unit),
    ceilingHeightMm: convertLengthToMm(ch.value!, unit),
    sideMarginMm: convertLengthToMm(sideMargin, unit),
    vanityGapMm: convertLengthToMm(vanityGap, unit),
    ceilingClearanceMm: convertLengthToMm(ceilingClearance, unit),
    preferredAspectRatio: aspect,
    doubleMirrorGapMm: convertLengthToMm(doubleGap, unit),
    minMirrorWidthMm:
      minW != null ? convertLengthToMm(minW, unit) : null,
    maxMirrorWidthMm:
      maxW != null ? convertLengthToMm(maxW, unit) : null,
    useManual: input.useManual,
    manualWidthMm,
    manualHeightMm,
    manualDiameterMm,
    sinkCenters,
  });

  if (!result) {
    errors.form =
      'This layout does not fit — check gaps, clearances, and margins.';
    return { isValid: false, errors, result: null };
  }

  return { isValid: true, errors: {}, result };
}
