/**
 * Bed size recommendation — pure math, centimeters internal.
 * Nominal regional charts; manufacturer dimensions may vary.
 */

import {
  WIDTH_TARGET_CM,
  type BedRegion,
  type BedSize,
  type BedSizeResult,
  type LengthUnit,
  type RoomFitStatus,
  type SleeperCount,
  type WidthPreference,
} from './types';

export const CM_PER_M = 100;
export const CM_PER_IN = 2.54;
export const CM_PER_FT = 30.48;
export const SQ_IN_PER_SQ_M = 1550.0031;

export function convertLengthToCm(value: number, unit: LengthUnit): number {
  if (unit === 'cm') return value;
  if (unit === 'm') return value * CM_PER_M;
  if (unit === 'in') return value * CM_PER_IN;
  return value * CM_PER_FT;
}

export function convertCmToLength(cm: number, unit: LengthUnit): number {
  if (unit === 'cm') return cm;
  if (unit === 'm') return cm / CM_PER_M;
  if (unit === 'in') return cm / CM_PER_IN;
  return cm / CM_PER_FT;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return convertCmToLength(convertLengthToCm(value, from), to);
}

export function fmt(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMeasurement(
  cm: number,
  unit: LengthUnit,
  digits?: number,
): string {
  const d =
    digits ??
    (unit === 'm' ? 3 : unit === 'in' || unit === 'ft' ? 2 : 1);
  return `${fmt(convertCmToLength(cm, unit), d)} ${unit}`;
}

export function formatBedDimensions(bed: BedSize, unit: LengthUnit): string {
  return `${formatMeasurement(bed.widthCm, unit)} × ${formatMeasurement(bed.lengthCm, unit)}`;
}

function inches(wIn: number, lIn: number): { widthCm: number; lengthCm: number } {
  return { widthCm: wIn * CM_PER_IN, lengthCm: lIn * CM_PER_IN };
}

/** Nominal North American adult/specialty sizes (crib excluded from adult recs). */
export const NORTH_AMERICA_BEDS: readonly BedSize[] = [
  {
    id: 'na-crib',
    name: 'Crib',
    region: 'north-america',
    ...inches(28, 52),
    specialty: true,
    suitableForAdults: false,
  },
  {
    id: 'na-twin',
    name: 'Twin',
    region: 'north-america',
    ...inches(38, 75),
    suitableForAdults: true,
  },
  {
    id: 'na-twin-xl',
    name: 'Twin XL',
    region: 'north-america',
    ...inches(38, 80),
    suitableForAdults: true,
  },
  {
    id: 'na-full',
    name: 'Full / Double',
    region: 'north-america',
    ...inches(54, 75),
    suitableForAdults: true,
  },
  {
    id: 'na-full-xl',
    name: 'Full XL',
    region: 'north-america',
    ...inches(54, 80),
    specialty: true,
    suitableForAdults: true,
  },
  {
    id: 'na-queen',
    name: 'Queen',
    region: 'north-america',
    ...inches(60, 80),
    suitableForAdults: true,
  },
  {
    id: 'na-olympic-queen',
    name: 'Olympic Queen',
    region: 'north-america',
    ...inches(66, 80),
    specialty: true,
    suitableForAdults: true,
  },
  {
    id: 'na-king',
    name: 'King',
    region: 'north-america',
    ...inches(76, 80),
    suitableForAdults: true,
  },
  {
    id: 'na-cal-king',
    name: 'California King',
    region: 'north-america',
    ...inches(72, 84),
    suitableForAdults: true,
  },
];

export const UK_BEDS: readonly BedSize[] = [
  {
    id: 'uk-small-single',
    name: 'Small Single',
    region: 'united-kingdom',
    widthCm: 75,
    lengthCm: 190,
    suitableForAdults: true,
  },
  {
    id: 'uk-single',
    name: 'Single',
    region: 'united-kingdom',
    widthCm: 90,
    lengthCm: 190,
    suitableForAdults: true,
  },
  {
    id: 'uk-small-double',
    name: 'Small Double',
    region: 'united-kingdom',
    widthCm: 120,
    lengthCm: 190,
    suitableForAdults: true,
  },
  {
    id: 'uk-double',
    name: 'Double',
    region: 'united-kingdom',
    widthCm: 135,
    lengthCm: 190,
    suitableForAdults: true,
  },
  {
    id: 'uk-king',
    name: 'King',
    region: 'united-kingdom',
    widthCm: 150,
    lengthCm: 200,
    suitableForAdults: true,
  },
  {
    id: 'uk-super-king',
    name: 'Super King',
    region: 'united-kingdom',
    widthCm: 180,
    lengthCm: 200,
    suitableForAdults: true,
  },
  {
    id: 'uk-emperor',
    name: 'Emperor',
    region: 'united-kingdom',
    widthCm: 200,
    lengthCm: 200,
    specialty: true,
    suitableForAdults: true,
  },
];

export const EUROPE_BEDS: readonly BedSize[] = [
  { id: 'eu-80x200', name: '80 × 200 cm', region: 'europe', widthCm: 80, lengthCm: 200, suitableForAdults: true },
  { id: 'eu-90x200', name: '90 × 200 cm', region: 'europe', widthCm: 90, lengthCm: 200, suitableForAdults: true },
  { id: 'eu-100x200', name: '100 × 200 cm', region: 'europe', widthCm: 100, lengthCm: 200, suitableForAdults: true },
  { id: 'eu-120x200', name: '120 × 200 cm', region: 'europe', widthCm: 120, lengthCm: 200, suitableForAdults: true },
  { id: 'eu-140x200', name: '140 × 200 cm', region: 'europe', widthCm: 140, lengthCm: 200, suitableForAdults: true },
  { id: 'eu-160x200', name: '160 × 200 cm', region: 'europe', widthCm: 160, lengthCm: 200, suitableForAdults: true },
  { id: 'eu-180x200', name: '180 × 200 cm', region: 'europe', widthCm: 180, lengthCm: 200, suitableForAdults: true },
  { id: 'eu-200x200', name: '200 × 200 cm', region: 'europe', widthCm: 200, lengthCm: 200, suitableForAdults: true },
  {
    id: 'eu-90x210',
    name: '90 × 210 cm',
    region: 'europe',
    widthCm: 90,
    lengthCm: 210,
    specialty: true,
    suitableForAdults: true,
  },
  {
    id: 'eu-140x220',
    name: '140 × 220 cm',
    region: 'europe',
    widthCm: 140,
    lengthCm: 220,
    specialty: true,
    suitableForAdults: true,
  },
];

export const AUSTRALIA_BEDS: readonly BedSize[] = [
  { id: 'au-single', name: 'Single', region: 'australia', widthCm: 92, lengthCm: 188, suitableForAdults: true },
  { id: 'au-long-single', name: 'Long Single', region: 'australia', widthCm: 92, lengthCm: 203, suitableForAdults: true },
  { id: 'au-king-single', name: 'King Single', region: 'australia', widthCm: 107, lengthCm: 203, suitableForAdults: true },
  { id: 'au-double', name: 'Double', region: 'australia', widthCm: 138, lengthCm: 188, suitableForAdults: true },
  { id: 'au-queen', name: 'Queen', region: 'australia', widthCm: 153, lengthCm: 203, suitableForAdults: true },
  { id: 'au-king', name: 'King', region: 'australia', widthCm: 183, lengthCm: 203, suitableForAdults: true },
  { id: 'au-super-king', name: 'Super King', region: 'australia', widthCm: 203, lengthCm: 203, suitableForAdults: true },
];

export function getBedSizesByRegion(region: BedRegion): readonly BedSize[] {
  if (region === 'north-america') return NORTH_AMERICA_BEDS;
  if (region === 'united-kingdom') return UK_BEDS;
  if (region === 'europe') return EUROPE_BEDS;
  if (region === 'australia') return AUSTRALIA_BEDS;
  return [];
}

export function calculateMinimumBedLength(
  heightCm: number,
  extraLegroomCm: number,
): number {
  return heightCm + extraLegroomCm;
}

export function calculateWidthPerSleeper(
  mattressWidthCm: number,
  sleeperCount: SleeperCount,
): number {
  return mattressWidthCm / sleeperCount;
}

export function calculateMattressArea(widthCm: number, lengthCm: number): {
  areaM2: number;
  areaIn2: number;
} {
  const areaM2 = (widthCm / 100) * (lengthCm / 100);
  const areaIn2 =
    convertCmToLength(widthCm, 'in') * convertCmToLength(lengthCm, 'in');
  return { areaM2, areaIn2 };
}

export function findMatchingBedSizes(
  beds: readonly BedSize[],
  minimumLengthCm: number,
  adultOnly = true,
): BedSize[] {
  return beds.filter(
    (b) =>
      (!adultOnly || b.suitableForAdults) &&
      b.lengthCm + 1e-9 >= minimumLengthCm,
  );
}

function scoreBed(
  bed: BedSize,
  targetWidthCm: number,
  sleeperCount: SleeperCount,
): number {
  // Prefer widths at or above a soft floor for couples (~120 cm) without hard-rejecting doubles.
  const coupleFloor = sleeperCount === 2 ? 120 : 0;
  const underFloor =
    sleeperCount === 2 && bed.widthCm < coupleFloor
      ? (coupleFloor - bed.widthCm) * 2
      : 0;
  const widthGap = Math.abs(bed.widthCm - targetWidthCm);
  const specialtyPenalty = bed.specialty ? 40 : 0;
  const area = bed.widthCm * bed.lengthCm;
  // Lower score is better. Tie-break via tiny area term.
  return widthGap + underFloor + specialtyPenalty + area / 1_000_000;
}

/**
 * Tie-break: closest width to preference, then non-specialty, then smaller footprint, then name.
 */
export function recommendBedSize(
  beds: readonly BedSize[],
  minimumLengthCm: number,
  targetWidthCm: number,
  sleeperCount: SleeperCount,
): { recommended: BedSize | null; alternatives: BedSize[] } {
  const matches = findMatchingBedSizes(beds, minimumLengthCm, true);
  if (matches.length === 0) {
    return { recommended: null, alternatives: [] };
  }
  const sorted = [...matches].sort((a, b) => {
    const sa = scoreBed(a, targetWidthCm, sleeperCount);
    const sb = scoreBed(b, targetWidthCm, sleeperCount);
    if (sa !== sb) return sa - sb;
    return a.name.localeCompare(b.name);
  });
  return {
    recommended: sorted[0] ?? null,
    alternatives: sorted.slice(1, 6),
  };
}

export function compareBedSizes(
  a: BedSize,
  b: BedSize,
): {
  widthCm: number;
  lengthCm: number;
  areaM2: number;
  areaIn2: number;
} {
  const aa = calculateMattressArea(a.widthCm, a.lengthCm);
  const ba = calculateMattressArea(b.widthCm, b.lengthCm);
  return {
    widthCm: b.widthCm - a.widthCm,
    lengthCm: b.lengthCm - a.lengthCm,
    areaM2: ba.areaM2 - aa.areaM2,
    areaIn2: ba.areaIn2 - aa.areaIn2,
  };
}

export function calculateBedClearances(
  roomWidthCm: number,
  roomLengthCm: number,
  bedWidthCm: number,
  bedLengthCm: number,
): { leftoverWidthCm: number; leftoverLengthCm: number } {
  return {
    leftoverWidthCm: roomWidthCm - bedWidthCm,
    leftoverLengthCm: roomLengthCm - bedLengthCm,
  };
}

export function calculateRoomFit(params: {
  roomWidthCm: number;
  roomLengthCm: number;
  mattressWidthCm: number;
  mattressLengthCm: number;
  frameExtraWidthCm: number;
  frameExtraLengthCm: number;
  walkingClearanceCm: number;
  rotate: boolean;
}): {
  status: RoomFitStatus;
  detail: string;
  totalWidthCm: number;
  totalLengthCm: number;
} {
  const bedW =
    params.mattressWidthCm + params.frameExtraWidthCm;
  const bedL =
    params.mattressLengthCm + params.frameExtraLengthCm;
  const totalWidthCm = params.rotate ? bedL : bedW;
  const totalLengthCm = params.rotate ? bedW : bedL;

  const { leftoverWidthCm, leftoverLengthCm } = calculateBedClearances(
    params.roomWidthCm,
    params.roomLengthCm,
    totalWidthCm,
    totalLengthCm,
  );

  if (leftoverWidthCm < -1e-6 || leftoverLengthCm < -1e-6) {
    return {
      status: 'does-not-fit',
      detail: `Footprint ${fmt(totalWidthCm, 1)} × ${fmt(totalLengthCm, 1)} cm exceeds the room.`,
      totalWidthCm,
      totalLengthCm,
    };
  }

  const clearance = params.walkingClearanceCm;
  // Split leftover along each axis as walkway budget (simple model).
  const minLeftover = Math.min(leftoverWidthCm, leftoverLengthCm);
  const maxLeftover = Math.max(leftoverWidthCm, leftoverLengthCm);

  if (minLeftover >= clearance - 1e-6) {
    return {
      status: 'fits-with-clearance',
      detail: `Fits with at least ${fmt(clearance, 0)} cm leftover on the tighter axis.`,
      totalWidthCm,
      totalLengthCm,
    };
  }
  if (maxLeftover >= clearance * 0.5 && minLeftover >= 0) {
    return {
      status: 'fits-reduced-clearance',
      detail:
        'Fits geometrically but walking clearance is below your preferred amount on at least one side.',
      totalWidthCm,
      totalLengthCm,
    };
  }
  return {
    status: 'fits-geometry-only',
    detail:
      'Mattress + frame fits the rectangle, but little walking space remains. Doors and furniture are not modeled.',
    totalWidthCm,
    totalLengthCm,
  };
}

export interface NumericBedInput {
  region: BedRegion;
  heightUnit: LengthUnit;
  sleeperHeightCm: number;
  secondSleeperHeightCm: number | null;
  sleeperCount: SleeperCount;
  extraLegroomCm: number;
  widthPreference: WidthPreference;
  customBed: BedSize | null;
  room:
    | {
        roomWidthCm: number;
        roomLengthCm: number;
        frameExtraWidthCm: number;
        frameExtraLengthCm: number;
        walkingClearanceCm: number;
        rotate: boolean;
      }
    | null;
  compareBedId: string | null;
}

export function calculateBedRecommendation(
  input: NumericBedInput,
): BedSizeResult | null {
  const {
    region,
    heightUnit,
    sleeperHeightCm,
    secondSleeperHeightCm,
    sleeperCount,
    extraLegroomCm,
    widthPreference,
    customBed,
    room,
    compareBedId,
  } = input;

  if (
    !(sleeperHeightCm > 0) ||
    !(extraLegroomCm >= 0) ||
    (sleeperCount === 2 &&
      secondSleeperHeightCm != null &&
      !(secondSleeperHeightCm > 0))
  ) {
    return null;
  }

  const effectiveHeightCm =
    sleeperCount === 2 && secondSleeperHeightCm != null
      ? Math.max(sleeperHeightCm, secondSleeperHeightCm)
      : sleeperHeightCm;

  const minimumLengthCm = calculateMinimumBedLength(
    effectiveHeightCm,
    extraLegroomCm,
  );
  const targetWidthCm = WIDTH_TARGET_CM[widthPreference][sleeperCount];

  const warnings: string[] = [];
  const formulaSteps: string[] = [];

  formulaSteps.push(
    `Lmin = H + C = ${fmt(effectiveHeightCm, 1)} + ${fmt(extraLegroomCm, 1)} = ${fmt(minimumLengthCm, 1)} cm.`,
  );

  let catalog = [...getBedSizesByRegion(region)];
  if (region === 'custom' && customBed) {
    catalog = [customBed];
  } else if (region === 'custom') {
    return null;
  }

  const { recommended, alternatives } = recommendBedSize(
    catalog,
    minimumLengthCm,
    targetWidthCm,
    sleeperCount,
  );

  if (!recommended) {
    warnings.push(
      'No matching standard size found. Consider a custom mattress or a different regional size.',
    );
  } else if (recommended.specialty) {
    warnings.push(
      `${recommended.name} is a specialty or less universal size — confirm availability with retailers.`,
    );
  }

  warnings.push(
    'Nominal chart sizes may differ slightly by brand. Mattress size is not the same as outer bed-frame size.',
  );

  let widthPerSleeperCm: number | null = null;
  let mattressAreaM2: number | null = null;
  let mattressAreaIn2: number | null = null;
  let roomFitStatus: RoomFitStatus = null;
  let roomFitDetail: string | null = null;

  if (recommended) {
    widthPerSleeperCm = calculateWidthPerSleeper(
      recommended.widthCm,
      sleeperCount,
    );
    const area = calculateMattressArea(
      recommended.widthCm,
      recommended.lengthCm,
    );
    mattressAreaM2 = area.areaM2;
    mattressAreaIn2 = area.areaIn2;
    formulaSteps.push(
      `Recommended ${recommended.name}: ${fmt(recommended.widthCm, 2)} × ${fmt(recommended.lengthCm, 2)} cm (≥ ${fmt(minimumLengthCm, 1)} cm length).`,
    );
    formulaSteps.push(
      `Width per sleeper = ${fmt(recommended.widthCm, 2)} / ${sleeperCount} = ${fmt(widthPerSleeperCm, 2)} cm.`,
    );

    if (room) {
      const fit = calculateRoomFit({
        roomWidthCm: room.roomWidthCm,
        roomLengthCm: room.roomLengthCm,
        mattressWidthCm: recommended.widthCm,
        mattressLengthCm: recommended.lengthCm,
        frameExtraWidthCm: room.frameExtraWidthCm,
        frameExtraLengthCm: room.frameExtraLengthCm,
        walkingClearanceCm: room.walkingClearanceCm,
        rotate: room.rotate,
      });
      roomFitStatus = fit.status;
      roomFitDetail = fit.detail;
      formulaSteps.push(
        `Room footprint (mattress + frame extras${room.rotate ? ', rotated' : ''}): ${fmt(fit.totalWidthCm, 1)} × ${fmt(fit.totalLengthCm, 1)} cm.`,
      );
    }
  }

  let compareBed: BedSize | null = null;
  let compareDiff: BedSizeResult['compareDiff'] = null;
  if (recommended && compareBedId) {
    const pool = [...catalog, ...alternatives, recommended];
    compareBed =
      pool.find((b) => b.id === compareBedId) ??
      getBedSizesByRegion(region).find((b) => b.id === compareBedId) ??
      null;
    if (compareBed) {
      compareDiff = compareBedSizes(recommended, compareBed);
    }
  }

  const explanation = recommended
    ? `${recommended.name} meets a minimum length of ${fmt(minimumLengthCm, 1)} cm for ${fmt(effectiveHeightCm, 1)} cm height plus ${fmt(extraLegroomCm, 1)} cm legroom, and is closest to your ${widthPreference.replace(/-/g, ' ')} width preference among matching ${region.replace(/-/g, ' ')} sizes.`
    : 'No standard mattress in this regional chart is long enough for the calculated minimum length.';

  return {
    region,
    heightUnit,
    sleeperCount,
    primaryHeightCm: sleeperHeightCm,
    secondHeightCm: secondSleeperHeightCm,
    effectiveHeightCm,
    extraLegroomCm,
    minimumLengthCm,
    widthPreference,
    targetWidthCm,
    recommended,
    alternatives,
    widthPerSleeperCm,
    mattressAreaM2,
    mattressAreaIn2,
    compareBed,
    compareDiff,
    roomFitStatus,
    roomFitDetail,
    explanation,
    warnings,
    formulaSteps,
  };
}
