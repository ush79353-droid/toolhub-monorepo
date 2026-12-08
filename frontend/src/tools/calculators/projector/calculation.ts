/**
 * Projector Calculator — pure engine (no React / HTTP / Mongo).
 */

import {
  AMBIENT_PRESETS,
  ASPECT_PRESETS,
  CM_PER_INCH,
  FEET_PER_METER,
  FL_TO_CD_M2,
  INCHES_PER_FOOT,
  MAX_DISTANCE_ANGLE_DEG,
  MIN_DISTANCE_ANGLE_DEG,
  RESOLUTION_PRESETS,
  SMPTE_HORIZONTAL_DEG,
  THX_HORIZONTAL_DEG,
  type AmbientPreset,
  type AspectPresetId,
  type BrightnessBand,
  type DistanceUnit,
  type LengthUnit,
  type MountPosition,
  type ProjectorInput,
  type ProjectorResult,
  type ResolutionPresetId,
  type ViewingStandard,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function inchesToCm(inches: number): number {
  return clean(inches * CM_PER_INCH);
}

export function cmToInches(cm: number): number {
  return clean(cm / CM_PER_INCH);
}

export function inchesToFeet(inches: number): number {
  return clean(inches / INCHES_PER_FOOT);
}

export function feetToInches(feet: number): number {
  return clean(feet * INCHES_PER_FOOT);
}

export function inchesToMeters(inches: number): number {
  return clean(inchesToFeet(inches) / FEET_PER_METER);
}

export function metersToInches(meters: number): number {
  return clean(feetToInches(meters * FEET_PER_METER));
}

export function toInches(value: number, unit: LengthUnit): number {
  if (!(value > 0)) return NaN;
  return unit === 'in' ? value : cmToInches(value);
}

export function fromInches(inches: number, unit: LengthUnit): number {
  if (!Number.isFinite(inches)) return NaN;
  return unit === 'in' ? inches : inchesToCm(inches);
}

export function distanceFromInches(inches: number, unit: DistanceUnit): number {
  if (!Number.isFinite(inches)) return NaN;
  return unit === 'ft' ? inchesToFeet(inches) : inchesToMeters(inches);
}

export function distanceToInches(value: number, unit: DistanceUnit): number {
  if (!(value > 0)) return NaN;
  return unit === 'ft' ? feetToInches(value) : metersToInches(value);
}

export function formatNumberForInput(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return '';
  const t = Number(n.toFixed(digits));
  return String(t);
}

export function resolveAspect(
  preset: AspectPresetId,
  customA: number | null,
  customB: number | null,
): { a: number; b: number; label: string } | null {
  if (preset === 'custom') {
    if (customA == null || customB == null || !(customA > 0) || !(customB > 0)) {
      return null;
    }
    return { a: customA, b: customB, label: `${customA}:${customB}` };
  }
  const found = ASPECT_PRESETS.find((p) => p.id === preset);
  if (!found) return null;
  return { a: found.a, b: found.b, label: found.label };
}

export function resolveResolution(
  preset: ResolutionPresetId,
  customW: number | null,
  customH: number | null,
): { widthPx: number; heightPx: number } | null {
  if (preset === 'custom') {
    if (
      customW == null ||
      customH == null ||
      !(customW > 0) ||
      !(customH > 0)
    ) {
      return null;
    }
    return { widthPx: customW, heightPx: customH };
  }
  const found = RESOLUTION_PRESETS.find((p) => p.id === preset);
  if (!found || found.widthPx == null || found.heightPx == null) return null;
  return { widthPx: found.widthPx, heightPx: found.heightPx };
}

/** W = D × a / √(a² + b²) */
export function screenWidthFromDiagonal(
  diagonal: number,
  a: number,
  b: number,
): number {
  if (!(diagonal > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((diagonal * a) / Math.sqrt(a * a + b * b));
}

/** H = D × b / √(a² + b²) */
export function screenHeightFromDiagonal(
  diagonal: number,
  a: number,
  b: number,
): number {
  if (!(diagonal > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((diagonal * b) / Math.sqrt(a * a + b * b));
}

export function screenDiagonal(width: number, height: number): number {
  if (!(width > 0) || !(height > 0)) return NaN;
  return clean(Math.sqrt(width * width + height * height));
}

export function screenArea(width: number, height: number): number {
  if (!(width > 0) || !(height > 0)) return NaN;
  return clean(width * height);
}

export function areaIn2ToFt2(areaIn2: number): number {
  if (!(areaIn2 > 0)) return NaN;
  return clean(areaIn2 / (INCHES_PER_FOOT * INCHES_PER_FOOT));
}

export function areaIn2ToM2(areaIn2: number): number {
  if (!(areaIn2 > 0)) return NaN;
  const cm2 = areaIn2 * CM_PER_INCH * CM_PER_INCH;
  return clean(cm2 / 10_000);
}

/** Height from width at aspect a:b */
export function heightFromWidth(width: number, a: number, b: number): number {
  if (!(width > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((width * b) / a);
}

/** Width from height at aspect a:b */
export function widthFromHeight(height: number, a: number, b: number): number {
  if (!(height > 0) || !(a > 0) || !(b > 0)) return NaN;
  return clean((height * a) / b);
}

/**
 * Viewing distance from screen width and horizontal FOV θ (degrees):
 * Distance = W / (2 tan(θ/2))
 */
export function viewingDistanceFromAngle(
  width: number,
  angleDeg: number,
): number {
  if (!(width > 0) || !(angleDeg > 0) || !(angleDeg < 180)) return NaN;
  const half = (angleDeg * Math.PI) / 180 / 2;
  const t = Math.tan(half);
  if (!(t > 0)) return NaN;
  return clean(width / (2 * t));
}

/** θ = 2 atan(W / (2D)) in degrees */
export function horizontalViewingAngle(
  width: number,
  distance: number,
): number {
  if (!(width > 0) || !(distance > 0)) return NaN;
  return clean(((2 * Math.atan(width / (2 * distance))) * 180) / Math.PI);
}

export function verticalViewingAngle(
  height: number,
  distance: number,
): number {
  if (!(height > 0) || !(distance > 0)) return NaN;
  return clean(((2 * Math.atan(height / (2 * distance))) * 180) / Math.PI);
}

export function idealAngleForStandard(
  standard: ViewingStandard,
  customDeg: number | null,
): number | null {
  if (standard === 'thx') return THX_HORIZONTAL_DEG;
  if (standard === 'smpte') return SMPTE_HORIZONTAL_DEG;
  if (customDeg == null || !(customDeg > 0) || !(customDeg < 180)) return null;
  return customDeg;
}

export function throwRatio(distance: number, imageWidth: number): number {
  if (!(distance > 0) || !(imageWidth > 0)) return NaN;
  return clean(distance / imageWidth);
}

export function throwDistance(ratio: number, imageWidth: number): number {
  if (!(ratio > 0) || !(imageWidth > 0)) return NaN;
  return clean(ratio * imageWidth);
}

export function imageWidthFromThrow(distance: number, ratio: number): number {
  if (!(distance > 0) || !(ratio > 0)) return NaN;
  return clean(distance / ratio);
}

/** fL = (lumens × gain) / area_ft² */
export function screenBrightnessFl(
  lumens: number,
  gain: number,
  areaFt2: number,
): number {
  if (!(lumens > 0) || !(gain > 0) || !(areaFt2 > 0)) return NaN;
  return clean((lumens * gain) / areaFt2);
}

export function flToCdM2(fl: number): number {
  if (!(fl >= 0) || !Number.isFinite(fl)) return NaN;
  return clean(fl * FL_TO_CD_M2);
}

export function requiredLumens(
  targetFl: number,
  areaFt2: number,
  gain: number,
): number {
  if (!(targetFl > 0) || !(areaFt2 > 0) || !(gain > 0)) return NaN;
  return clean((targetFl * areaFt2) / gain);
}

export function projectorOffset(
  offsetPct: number,
  screenHeight: number,
): number {
  if (!Number.isFinite(offsetPct) || !(screenHeight > 0)) return NaN;
  return clean((offsetPct / 100) * screenHeight);
}

export function horizontalPpi(widthPx: number, widthIn: number): number {
  if (!(widthPx > 0) || !(widthIn > 0)) return NaN;
  return clean(widthPx / widthIn);
}

export function verticalPpi(heightPx: number, heightIn: number): number {
  if (!(heightPx > 0) || !(heightIn > 0)) return NaN;
  return clean(heightPx / heightIn);
}

export function classifyBrightness(
  fl: number,
  ambient: AmbientPreset,
): { band: BrightnessBand; label: string } {
  const preset = AMBIENT_PRESETS.find((p) => p.id === ambient);
  const target = preset?.targetFl ?? 14;
  if (!(fl > 0)) return { band: 'low', label: 'Low' };
  if (fl < target * 0.55) return { band: 'low', label: 'Low' };
  if (fl < target * 0.85) return { band: 'moderate', label: 'Moderate' };
  if (fl <= target * 1.35) return { band: 'recommended', label: 'Recommended' };
  return { band: 'high', label: 'High' };
}

export function throwClassNote(ratio: number): string {
  if (!(ratio > 0)) return 'Enter a valid throw ratio.';
  if (ratio < 0.4) {
    return 'Ultra-short throw class (illustrative). Confirm the projector’s throw map.';
  }
  if (ratio < 1) {
    return 'Short-throw class (illustrative). Confirm the projector’s throw map.';
  }
  if (ratio <= 2) {
    return 'Standard-throw class (illustrative). Confirm the projector’s throw map.';
  }
  return 'Long-throw class (illustrative). Confirm the projector’s throw map.';
}

export function mountNote(
  position: MountPosition,
  offsetIn: number,
  heightIn: number,
): string {
  const abs = Math.abs(offsetIn);
  const side =
    offsetIn >= 0
      ? 'above the image bottom / toward the ceiling side of the frame'
      : 'below the image top / toward the floor side of the frame';
  if (position === 'ceiling') {
    return `Ceiling mount: lens center sits about ${formatMeasure(abs, 'in')} ${side} for a ${formatMeasure(heightIn, 'in')} image height at the entered offset %. Check the projector’s offset definition.`;
  }
  if (position === 'table') {
    return `Table / shelf mount: lens center sits about ${formatMeasure(abs, 'in')} relative to the image for the entered offset %. Prefer optical lens shift over keystone when available.`;
  }
  return `Rear projection: offset still shifts the lens relative to the image; verify the manufacturer’s rear-throw and offset diagrams.`;
}

export function formatMeasure(value: number, unit: LengthUnit | DistanceUnit): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  const digits = abs >= 100 ? 1 : abs >= 10 ? 2 : 3;
  return `${value.toFixed(digits)} ${unit}`;
}

export function formatResultSummary(
  result: ProjectorResult,
  pageUrl: string,
): string {
  return [
    `Screen ${formatMeasure(result.diagonalIn, 'in')} diagonal (${result.aspectLabel})`,
    `W×H ${formatMeasure(result.widthIn, 'in')} × ${formatMeasure(result.heightIn, 'in')}`,
    `Ideal seat ≈ ${formatMeasure(result.idealDistanceIn, 'in')} (${result.idealAngleDeg}° HFOV)`,
    `Brightness ≈ ${result.screenFl.toFixed(1)} fL (${result.screenCdM2.toFixed(0)} cd/m²)`,
    `Throw ≈ ${formatMeasure(result.throwDistanceIn, 'in')} @ ratio ${result.throwRatio.toFixed(3)}`,
    pageUrl,
  ].join('\n');
}

export function buildProjectorResult(args: {
  aspectA: number;
  aspectB: number;
  aspectLabel: string;
  widthPx: number;
  heightPx: number;
  widthIn: number;
  heightIn: number;
  diagonalIn: number;
  idealAngleDeg: number;
  lumens: number;
  screenGain: number;
  ambient: AmbientPreset;
  desiredFl: number | null;
  throwRatioValue: number;
  throwDistanceIn: number;
  throwImageWidthIn: number;
  offsetPct: number;
  lensShiftPct: number;
  mountPosition: MountPosition;
}): ProjectorResult {
  const {
    aspectA,
    aspectB,
    aspectLabel,
    widthPx,
    heightPx,
    widthIn,
    heightIn,
    diagonalIn,
    idealAngleDeg,
    lumens,
    screenGain,
    ambient,
    desiredFl,
    throwRatioValue,
    throwDistanceIn,
    throwImageWidthIn,
    offsetPct,
    lensShiftPct,
    mountPosition,
  } = args;

  const areaIn2 = screenArea(widthIn, heightIn);
  const areaFt2 = areaIn2ToFt2(areaIn2);
  const areaM2 = areaIn2ToM2(areaIn2);
  const minDistanceIn = viewingDistanceFromAngle(
    widthIn,
    MIN_DISTANCE_ANGLE_DEG,
  );
  const maxDistanceIn = viewingDistanceFromAngle(
    widthIn,
    MAX_DISTANCE_ANGLE_DEG,
  );
  const idealDistanceIn = viewingDistanceFromAngle(widthIn, idealAngleDeg);
  const thxDistanceIn = viewingDistanceFromAngle(widthIn, THX_HORIZONTAL_DEG);
  const smpteDistanceIn = viewingDistanceFromAngle(
    widthIn,
    SMPTE_HORIZONTAL_DEG,
  );
  const horizontalFovAtIdealDeg = horizontalViewingAngle(
    widthIn,
    idealDistanceIn,
  );
  const verticalFovAtIdealDeg = verticalViewingAngle(heightIn, idealDistanceIn);
  const ppiX = horizontalPpi(widthPx, widthIn);
  const ppiY = verticalPpi(heightPx, heightIn);
  const screenFl = screenBrightnessFl(lumens, screenGain, areaFt2);
  const screenCdM2 = flToCdM2(screenFl);
  const { band, label } = classifyBrightness(screenFl, ambient);
  const recommendedLumens =
    desiredFl != null && desiredFl > 0
      ? requiredLumens(desiredFl, areaFt2, screenGain)
      : requiredLumens(
          AMBIENT_PRESETS.find((p) => p.id === ambient)?.targetFl ?? 14,
          areaFt2,
          screenGain,
        );

  const offsetDistanceIn = projectorOffset(offsetPct, heightIn);
  const lensShiftDistanceIn = projectorOffset(lensShiftPct, heightIn);

  // Illustrative ±10% throw band around the solved distance (not a manufacturer map).
  const throwMinIn = clean(throwDistanceIn * 0.9);
  const throwMaxIn = clean(throwDistanceIn * 1.1);

  const seatingNote = `Ideal seat uses ~${idealAngleDeg}° horizontal FOV (~${formatMeasure(idealDistanceIn, 'in')} / ${formatMeasure(inchesToFeet(idealDistanceIn), 'ft')}). Closer reference (~${MIN_DISTANCE_ANGLE_DEG}°) ≈ ${formatMeasure(minDistanceIn, 'in')}; farther (~${MAX_DISTANCE_ANGLE_DEG}°) ≈ ${formatMeasure(maxDistanceIn, 'in')}.`;

  const resolutionNote = `${widthPx}×${heightPx} (${clean(widthPx * heightPx).toLocaleString()} px). Density ≈ ${ppiX.toFixed(1)} PPIₓ × ${ppiY.toFixed(1)} PPIᵧ. Resolution alone does not set perceived quality — seating distance and content matter.`;

  const summaryText = `${diagonalIn.toFixed(1)}" ${aspectLabel} · ideal ${inchesToFeet(idealDistanceIn).toFixed(1)} ft · ${screenFl.toFixed(1)} fL · throw ${inchesToFeet(throwDistanceIn).toFixed(1)} ft`;

  const explanation = `Width ${widthIn.toFixed(2)} in, height ${heightIn.toFixed(2)} in from ${aspectLabel}. Brightness ${screenFl.toFixed(2)} fL (${screenCdM2.toFixed(1)} cd/m²) at ${lumens} lm × gain ${screenGain}. Throw ratio ${throwRatioValue.toFixed(3)} → ${throwDistanceIn.toFixed(2)} in. Offset ${offsetPct}% → ${offsetDistanceIn.toFixed(2)} in.`;

  return {
    aspectA,
    aspectB,
    aspectLabel,
    widthPx,
    heightPx,
    totalPixels: clean(widthPx * heightPx),
    diagonalIn,
    widthIn,
    heightIn,
    areaIn2,
    areaFt2,
    areaM2,
    ppiX,
    ppiY,
    minDistanceIn,
    maxDistanceIn,
    idealDistanceIn,
    thxDistanceIn,
    smpteDistanceIn,
    idealAngleDeg,
    horizontalFovAtIdealDeg,
    verticalFovAtIdealDeg,
    seatingNote,
    resolutionNote,
    lumens,
    screenGain,
    screenFl,
    screenCdM2,
    brightnessBand: band,
    brightnessLabel: label,
    recommendedLumens: Number.isFinite(recommendedLumens)
      ? recommendedLumens
      : null,
    throwRatio: throwRatioValue,
    throwDistanceIn,
    throwImageWidthIn,
    throwMinIn,
    throwMaxIn,
    throwPositionNote: throwClassNote(throwRatioValue),
    offsetPct,
    offsetDistanceIn,
    lensShiftPct,
    lensShiftDistanceIn,
    mountNote: mountNote(mountPosition, offsetDistanceIn, heightIn),
    summaryText,
    explanation,
  };
}

/** Sync derived screen sides for form display after a drive-field edit. */
export function syncScreenFields(
  input: ProjectorInput,
  widthIn: number,
  heightIn: number,
  diagonalIn: number,
): Partial<ProjectorInput> {
  return {
    width: formatNumberForInput(fromInches(widthIn, input.sizeUnit)),
    height: formatNumberForInput(fromInches(heightIn, input.sizeUnit)),
    diagonal: formatNumberForInput(
      fromInches(diagonalIn, input.diagonalUnit),
    ),
  };
}
