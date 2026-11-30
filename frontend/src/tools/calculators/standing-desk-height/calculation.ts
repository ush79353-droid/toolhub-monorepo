import {
  cmToFeetInches,
  cmToInches,
  inchesToCm,
  roundCm,
} from '@/tools/calculators/desk-height/calculation';
import {
  COMPARISON_HEIGHTS_CM,
  KG_PER_LB,
  MODEL_NOTE,
  SITTING_MET,
  STAND_ELBOW_RATIO,
  STANDING_MET,
  type DeskMethod,
  type HeightUnit,
  type StandingDeskHeightResult,
  type TimeUnit,
  type WeightUnit,
} from './types';

export function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function heightToCm(
  value: number,
  unit: HeightUnit,
  ft?: number,
  inches?: number
): number {
  if (unit === 'cm') return value;
  if (unit === 'm') return value * 100;
  if (unit === 'in') return inchesToCm(value);
  return inchesToCm((ft ?? 0) * 12 + (inches ?? 0));
}

export function weightToKg(value: number, unit: WeightUnit): number {
  return unit === 'kg' ? value : value * KG_PER_LB;
}

export function durationToHours(value: number, unit: TimeUnit): number {
  return unit === 'hours' ? value : value / 60;
}

export function estimateStandingElbowCm(statureCm: number): number {
  return statureCm * STAND_ELBOW_RATIO;
}

export function computeStandingDeskCm(args: {
  method: DeskMethod;
  statureCm: number;
  heightIncludesShoes: boolean;
  shoeHeightCm: number;
  measuredElbowCm?: number;
  personalAdjustmentCm: number;
}): {
  deskCm: number;
  adjustedStatureCm: number;
  isEstimate: boolean;
  method: DeskMethod;
} {
  let adjustedStature = args.statureCm;
  if (!args.heightIncludesShoes) {
    adjustedStature += Math.max(0, args.shoeHeightCm);
  }

  let elbow: number;
  let isEstimate: boolean;
  let method = args.method;

  if (
    args.method === 'measured-elbow' &&
    args.measuredElbowCm != null &&
    Number.isFinite(args.measuredElbowCm)
  ) {
    elbow = args.measuredElbowCm;
    isEstimate = false;
  } else {
    elbow = estimateStandingElbowCm(adjustedStature);
    isEstimate = true;
    method = 'estimated';
  }

  return {
    deskCm: roundCm(elbow + args.personalAdjustmentCm, 1),
    adjustedStatureCm: roundCm(adjustedStature, 1),
    isEstimate,
    method,
  };
}

export function computeSittingDeskCm(args: {
  seatHeightCm: number;
  seatedElbowAboveSeatCm: number;
  adjustmentCm: number;
}): number {
  return roundCm(
    args.seatHeightCm + args.seatedElbowAboveSeatCm + args.adjustmentCm,
    1
  );
}

export function computeStandingCalories(args: {
  weightKg: number;
  hoursStanding: number;
  standingMet?: number;
  sittingMet?: number;
}): {
  totalStandingCalories: number;
  estimatedSittingCalories: number;
  additionalStandingCalories: number;
  caloriesPerHour: number;
} {
  const standingMet = args.standingMet ?? STANDING_MET;
  const sittingMet = args.sittingMet ?? SITTING_MET;
  const totalStandingCalories =
    standingMet * args.weightKg * args.hoursStanding;
  const estimatedSittingCalories =
    sittingMet * args.weightKg * args.hoursStanding;
  const additionalStandingCalories =
    (standingMet - sittingMet) * args.weightKg * args.hoursStanding;
  return {
    totalStandingCalories: round2(totalStandingCalories),
    estimatedSittingCalories: round2(estimatedSittingCalories),
    additionalStandingCalories: round2(additionalStandingCalories),
    caloriesPerHour: round2(standingMet * args.weightKg),
  };
}

export function buildComparisonRows(
  ratio: number = STAND_ELBOW_RATIO
): { heightCm: number; deskCm: number }[] {
  return COMPARISON_HEIGHTS_CM.map((heightCm) => ({
    heightCm,
    deskCm: roundCm(heightCm * ratio, 1),
  }));
}

export function computeStandingDeskHeight(args: {
  focus: StandingDeskHeightResult['focus'];
  statureCm: number;
  heightIncludesShoes: boolean;
  shoeHeightCm: number;
  method: DeskMethod;
  measuredElbowCm?: number;
  personalAdjustmentCm: number;
  seatHeightCm?: number;
  seatedElbowAboveSeatCm?: number;
  sittingAdjustmentCm?: number;
  weightKg?: number;
  hoursStanding?: number;
  showSchedule: boolean;
  workdayHours?: number;
  scheduleStandingHours?: number;
  scheduleSittingHours?: number;
  breakHours?: number;
}): StandingDeskHeightResult {
  const standing = computeStandingDeskCm({
    method: args.method,
    statureCm: args.statureCm,
    heightIncludesShoes: args.heightIncludesShoes,
    shoeHeightCm: args.shoeHeightCm,
    measuredElbowCm: args.measuredElbowCm,
    personalAdjustmentCm: args.personalAdjustmentCm,
  });

  const half = Math.max(2.5, 0.015 * standing.adjustedStatureCm);
  const standingDeskIn = round1(cmToInches(standing.deskCm));
  const standingFeetInches = cmToFeetInches(standing.deskCm);

  let sittingDeskCm: number | null = null;
  if (
    args.seatHeightCm != null &&
    args.seatedElbowAboveSeatCm != null &&
    args.focus !== 'calories'
  ) {
    sittingDeskCm = computeSittingDeskCm({
      seatHeightCm: args.seatHeightCm,
      seatedElbowAboveSeatCm: args.seatedElbowAboveSeatCm,
      adjustmentCm: args.sittingAdjustmentCm ?? 0,
    });
  }

  let calories = null as ReturnType<typeof computeStandingCalories> | null;
  if (args.weightKg != null && args.hoursStanding != null) {
    calories = computeStandingCalories({
      weightKg: args.weightKg,
      hoursStanding: args.hoursStanding,
    });
  }

  let schedule: StandingDeskHeightResult['schedule'] = null;
  if (
    args.showSchedule &&
    args.workdayHours != null &&
    args.scheduleStandingHours != null &&
    args.scheduleSittingHours != null &&
    args.weightKg != null
  ) {
    const breakHours = args.breakHours ?? 0;
    const standKcal =
      STANDING_MET * args.weightKg * args.scheduleStandingHours;
    const sitKcal = SITTING_MET * args.weightKg * args.scheduleSittingHours;
    const sittingOnly =
      SITTING_MET *
      args.weightKg *
      (args.scheduleStandingHours + args.scheduleSittingHours);
    const changes =
      args.scheduleStandingHours > 0 && args.scheduleSittingHours > 0
        ? Math.max(2, Math.round(args.workdayHours))
        : 0;
    schedule = {
      workdayHours: args.workdayHours,
      standingHours: args.scheduleStandingHours,
      sittingHours: args.scheduleSittingHours,
      breakHours,
      positionChanges: changes,
      totalKcal: round2(standKcal + sitKcal),
      sittingOnlyKcal: round2(sittingOnly),
      differenceKcal: round2(standKcal + sitKcal - sittingOnly),
    };
  }

  const interpretation = standing.isEstimate
    ? `Based on your entered height of ${round1(args.statureCm)} cm and the selected estimation method (stature × ${STAND_ELBOW_RATIO}), your standing desk height starting point is approximately ${standing.deskCm} cm. Adjust this recommendation to match your measured elbow position and comfort.`
    : `Based on your measured standing elbow height, your standing desk height starting point is approximately ${standing.deskCm} cm after personal adjustment. Fine-tune until shoulders are relaxed and wrists stay neutral.`;

  return {
    focus: args.focus,
    statureCm: round1(args.statureCm),
    adjustedStatureCm: standing.adjustedStatureCm,
    standingDeskCm: standing.deskCm,
    standingDeskIn,
    standingFeetInches: {
      feet: standingFeetInches.feet,
      inches: round1(standingFeetInches.inches),
    },
    standingRangeLowCm: roundCm(standing.deskCm - half, 1),
    standingRangeHighCm: roundCm(standing.deskCm + half, 1),
    standingMethod: standing.method,
    standingIsEstimate: standing.isEstimate,
    sittingDeskCm,
    sittingRangeLowCm:
      sittingDeskCm != null ? roundCm(sittingDeskCm - half, 1) : null,
    sittingRangeHighCm:
      sittingDeskCm != null ? roundCm(sittingDeskCm + half, 1) : null,
    totalStandingKcal: calories?.totalStandingCalories ?? null,
    estimatedSittingKcal: calories?.estimatedSittingCalories ?? null,
    additionalStandingKcal: calories?.additionalStandingCalories ?? null,
    kcalPerHour: calories?.caloriesPerHour ?? null,
    weightKg: args.weightKg != null ? round2(args.weightKg) : null,
    hoursStanding: args.hoursStanding ?? null,
    standingMet: STANDING_MET,
    sittingMet: SITTING_MET,
    schedule,
    comparisonRows: buildComparisonRows(),
    interpretation,
    tips: [
      'Start with the calculated height, then adjust the desk until your shoulders are relaxed and your wrists remain comfortably neutral.',
      'Keep elbows near desk height with relaxed shoulders.',
      'Position the keyboard and mouse so wrists stay roughly straight.',
      'Place the monitor so you can look slightly downward without craning your neck.',
      'Support your feet; use an anti-fatigue mat if standing for longer blocks.',
      'Alternate sitting and standing—do not treat all-day standing as required.',
    ],
    modelNote: MODEL_NOTE,
  };
}

export function formatResultSummary(
  result: StandingDeskHeightResult,
  pageUrl: string
): string {
  const lines = [
    'Standing Desk Height Calculator — Omega Calculators',
    `User Height: ${result.statureCm} cm`,
    `Method: ${result.standingIsEstimate ? 'Estimated Elbow Height' : 'Measured Elbow Height'}`,
    `Recommended Starting Height: ${result.standingDeskCm} cm (${result.standingDeskIn} in)`,
  ];
  if (result.sittingDeskCm != null) {
    lines.push(`Sitting Desk Starting Height: ${result.sittingDeskCm} cm`);
  }
  if (
    result.hoursStanding != null &&
    result.weightKg != null &&
    result.totalStandingKcal != null
  ) {
    lines.push(`Estimated Standing Duration: ${result.hoursStanding} hours`);
    lines.push(`Body Weight: ${result.weightKg} kg`);
    lines.push(
      `Estimated Standing Expenditure: ${result.totalStandingKcal} kcal`
    );
    lines.push(
      `Additional Expenditure vs. Sitting: ${result.additionalStandingKcal} kcal`
    );
    lines.push(
      `Assumptions: standing ${result.standingMet} MET, sitting ${result.sittingMet} MET`
    );
  }
  lines.push(result.modelNote);
  lines.push(pageUrl);
  return lines.join('\n');
}

export { cmToInches, inchesToCm, cmToFeetInches, roundCm };
