import { calculateHammockHang, toKg, toMeters } from './calculation';
import type {
  HammockHangFieldErrors,
  HammockHangInput,
  HammockHangResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  return n;
}

export function evaluateHammockHang(input: HammockHangInput): {
  errors: HammockHangFieldErrors;
  result: HammockHangResult | null;
} {
  const errors: HammockHangFieldErrors = {};

  const anchor = parseNum(input.anchorDistance);
  if (anchor === null) {
    errors.anchorDistance = 'Enter distance between anchors.';
  } else if (Number.isNaN(anchor) || anchor <= 0) {
    errors.anchorDistance = 'Anchor distance must be positive.';
  }

  const sit = parseNum(input.preferredSitHeight);
  if (sit === null) {
    errors.preferredSitHeight = 'Enter preferred sit height.';
  } else if (Number.isNaN(sit) || sit < 0) {
    errors.preferredSitHeight = 'Sit height must be zero or positive.';
  }

  const weight = parseNum(input.occupantWeight);
  if (weight === null) {
    errors.occupantWeight = 'Enter weight in the hammock.';
  } else if (Number.isNaN(weight) || weight <= 0) {
    errors.occupantWeight = 'Weight must be positive.';
  }

  const hammock = parseNum(input.hammockLength);
  if (hammock === null) {
    errors.hammockLength = 'Enter hammock length.';
  } else if (Number.isNaN(hammock) || hammock <= 0) {
    errors.hammockLength = 'Hammock length must be positive.';
  }

  const ridge = parseNum(input.ridgelineLength);
  if (ridge === null) {
    errors.ridgelineLength = 'Enter ridgeline length.';
  } else if (Number.isNaN(ridge) || ridge <= 0) {
    errors.ridgelineLength = 'Ridgeline length must be positive.';
  }

  const angle = parseNum(input.hangAngleDeg);
  if (angle === null) {
    errors.hangAngleDeg = 'Enter hang angle in degrees.';
  } else if (Number.isNaN(angle) || angle <= 0 || angle >= 90) {
    errors.hangAngleDeg = 'Hang angle must be strictly between 0° and 90°.';
  }

  if (
    anchor == null ||
    Number.isNaN(anchor!) ||
    anchor! <= 0 ||
    sit == null ||
    Number.isNaN(sit!) ||
    sit! < 0 ||
    weight == null ||
    Number.isNaN(weight!) ||
    weight! <= 0 ||
    hammock == null ||
    Number.isNaN(hammock!) ||
    hammock! <= 0 ||
    ridge == null ||
    Number.isNaN(ridge!) ||
    ridge! <= 0 ||
    angle == null ||
    Number.isNaN(angle!) ||
    angle! <= 0 ||
    angle! >= 90
  ) {
    return { errors, result: null };
  }

  const anchorSpacingM = toMeters(anchor, input.anchorDistanceUnit);
  const preferredSitHeightM = toMeters(sit, input.sitHeightUnit);
  const hammockLengthM = toMeters(hammock, input.hammockLengthUnit);
  const ridgelineM = toMeters(ridge, input.ridgelineLengthUnit);
  const massKg = toKg(weight, input.weightUnit);

  if (
    !Number.isFinite(anchorSpacingM) ||
    !Number.isFinite(preferredSitHeightM) ||
    !Number.isFinite(hammockLengthM) ||
    !Number.isFinite(ridgelineM) ||
    !Number.isFinite(massKg)
  ) {
    errors.form = 'Unable to convert units.';
    return { errors, result: null };
  }

  if (anchorSpacingM <= ridgelineM) {
    errors.anchorDistance =
      'Anchor spacing must be greater than ridgeline length.';
  }

  const result = calculateHammockHang({
    anchorSpacingM,
    preferredSitHeightM,
    massKg,
    hammockLengthM,
    ridgelineM,
    hangAngleDeg: angle,
  });

  if (!result.geometryValid) {
    return { errors, result: null };
  }

  return { errors, result };
}
