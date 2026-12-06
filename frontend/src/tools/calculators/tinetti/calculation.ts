/**
 * Tinetti Performance-Oriented Mobility Assessment (POMA), 1986.
 * Balance section max 16, Gait max 12, Total max 28.
 *
 * Risk (Omni screenshot / prompt teaching bands on this layout):
 *   ≤18 — high fall risk
 *   19–23 — moderate fall risk
 *   ≥24 — low fall risk
 * Equivalent prompt wording: <19 high; 19–23 moderate; >23 low.
 *
 * Educational mobility screening only — requires qualified clinical observation.
 */

import {
  BALANCE_FIELDS,
  GAIT_FIELDS,
  type TinettiField,
  type TinettiInput,
  type TinettiResult,
  type TinettiRiskBand,
} from './types';

export { BALANCE_FIELDS, GAIT_FIELDS };
export type { TinettiField };

export const BALANCE_MAX = 16;
export const GAIT_MAX = 12;
export const TOTAL_MAX = 28;
export const BALANCE_ITEM_COUNT = 10;
export const GAIT_ITEM_COUNT = 10;
export const TOTAL_ITEM_COUNT = BALANCE_ITEM_COUNT + GAIT_ITEM_COUNT;

export const DISCLAIMER =
  'Educational POMA/Tinetti scoring worksheet only. Observations must be made by a trained clinician during a standardized assessment. Not a diagnosis or substitute for fall-prevention planning. Answers are not stored.';

export interface TinettiOption {
  value: number;
  label: string;
}

export interface TinettiItemDef {
  field: TinettiField;
  legend: string;
  options: readonly TinettiOption[];
}

const opt = (value: number, label: string): TinettiOption => ({ value, label });

export const BALANCE_ITEMS: readonly TinettiItemDef[] = [
  {
    field: 'sittingBalance',
    legend: 'Sitting balance',
    options: [
      opt(0, 'Leans or slides in chair'),
      opt(1, 'Steady, safe'),
    ],
  },
  {
    field: 'risesFromChair',
    legend: 'Rises from chair',
    options: [
      opt(0, 'Unable without help'),
      opt(1, 'Able, uses arms'),
      opt(2, 'Able without use of arms'),
    ],
  },
  {
    field: 'attemptsToArise',
    legend: 'Attempts to arise',
    options: [
      opt(0, 'Unable without help'),
      opt(1, 'Able, requires >1 attempt'),
      opt(2, 'Able to rise in 1 attempt'),
    ],
  },
  {
    field: 'immediateStanding',
    legend: 'Immediate standing balance (first 5 sec)',
    options: [
      opt(0, 'Unsteady'),
      opt(1, 'Steady, uses support'),
      opt(2, 'Steady without support'),
    ],
  },
  {
    field: 'standingBalance',
    legend: 'Standing balance',
    options: [
      opt(0, 'Unsteady'),
      opt(1, 'Steady, wide stance or uses support'),
      opt(2, 'Narrow stance, no support'),
    ],
  },
  {
    field: 'nudged',
    legend: 'Nudged (sternum, 3× at shoulder width)',
    options: [
      opt(0, 'Begins to fall'),
      opt(1, 'Staggers, grabs, catches self'),
      opt(2, 'Steady'),
    ],
  },
  {
    field: 'eyesClosed',
    legend: 'Eyes closed (at maximum stand height)',
    options: [opt(0, 'Unsteady'), opt(1, 'Steady')],
  },
  {
    field: 'turningSteps',
    legend: 'Turning 360° — steps',
    options: [opt(0, 'Discontinuous steps'), opt(1, 'Continuous')],
  },
  {
    field: 'turningSteadiness',
    legend: 'Turning 360° — steadiness',
    options: [
      opt(0, 'Unsteady (grabs, staggers)'),
      opt(1, 'Steady'),
    ],
  },
  {
    field: 'sittingDown',
    legend: 'Sitting down',
    options: [
      opt(0, 'Unsafe (misjudged distance, falls)'),
      opt(1, 'Uses arms, not smooth'),
      opt(2, 'Safe, smooth motion'),
    ],
  },
];

export const GAIT_ITEMS: readonly TinettiItemDef[] = [
  {
    field: 'indication',
    legend: 'Indication of gait (immediately after told to go)',
    options: [
      opt(0, 'Any hesitancy or multiple attempts'),
      opt(1, 'No hesitancy'),
    ],
  },
  {
    field: 'stepLengthRight',
    legend: 'Step length and height — right',
    options: [
      opt(0, 'Step-to (does not pass left stance foot)'),
      opt(1, 'Step-through (passes left stance foot)'),
    ],
  },
  {
    field: 'stepLengthLeft',
    legend: 'Step length and height — left',
    options: [
      opt(0, 'Step-to (does not pass right stance foot)'),
      opt(1, 'Step-through (passes right stance foot)'),
    ],
  },
  {
    field: 'footClearanceRight',
    legend: 'Foot clearance — right foot',
    options: [
      opt(0, 'Right foot does not clear floor'),
      opt(1, 'Right foot clears floor'),
    ],
  },
  {
    field: 'footClearanceLeft',
    legend: 'Foot clearance — left foot',
    options: [
      opt(0, 'Left foot does not clear floor'),
      opt(1, 'Left foot clears floor'),
    ],
  },
  {
    field: 'symmetry',
    legend: 'Step symmetry',
    options: [
      opt(0, 'Right and left step length unequal'),
      opt(1, 'Right and left appear equal'),
    ],
  },
  {
    field: 'continuity',
    legend: 'Step continuity',
    options: [
      opt(0, 'Stopping or discontinuity between steps'),
      opt(1, 'Steps appear continuous'),
    ],
  },
  {
    field: 'path',
    legend: 'Path (observed off 3 m / 10 ft course)',
    options: [
      opt(0, 'Marked deviation'),
      opt(1, 'Mild/moderate deviation or uses aid'),
      opt(2, 'Straight without aid'),
    ],
  },
  {
    field: 'trunk',
    legend: 'Trunk',
    options: [
      opt(0, 'Marked sway or uses walking aid'),
      opt(1, 'No sway, flex knees/back, or uses arms for stability'),
      opt(2, 'No sway, no flex, no arms, no aid'),
    ],
  },
  {
    field: 'walkingStance',
    legend: 'Walking stance',
    options: [opt(0, 'Heels apart'), opt(1, 'Heels almost touching')],
  },
];

export function classifyRisk(total: number): {
  band: TinettiRiskBand;
  label: string;
} {
  if (total <= 18) {
    return { band: 'high', label: 'High fall risk' };
  }
  if (total <= 23) {
    return { band: 'moderate', label: 'Moderate fall risk' };
  }
  return { band: 'low', label: 'Low fall risk' };
}

function sumFields(
  input: TinettiInput,
  fields: readonly TinettiField[],
): number | null {
  let total = 0;
  for (const f of fields) {
    const v = input[f];
    if (v === null) return null;
    total += v;
  }
  return total;
}

export function answeredCount(input: TinettiInput): number {
  return [...BALANCE_FIELDS, ...GAIT_FIELDS].filter((k) => input[k] !== null)
    .length;
}

export function calculateTinetti(input: TinettiInput): TinettiResult | null {
  const balanceTotal = sumFields(input, BALANCE_FIELDS);
  const gaitTotal = sumFields(input, GAIT_FIELDS);
  if (balanceTotal === null || gaitTotal === null) return null;

  const total = balanceTotal + gaitTotal;
  const risk = classifyRisk(total);

  return {
    balanceTotal,
    gaitTotal,
    total,
    balanceMax: BALANCE_MAX,
    gaitMax: GAIT_MAX,
    totalMax: TOTAL_MAX,
    riskBand: risk.band,
    riskLabel: risk.label,
    interpretation: `Balance ${balanceTotal}/${BALANCE_MAX}, Gait ${gaitTotal}/${GAIT_MAX}, Total ${total}/${TOTAL_MAX} — ${risk.label} on the Tinetti POMA teaching bands.`,
    disclaimer: DISCLAIMER,
  };
}

/** Screenshot fixture (Balance 10, Gait 10, Total 20 moderate). */
export function screenshotFixtureInput(): TinettiInput {
  return {
    sittingBalance: 1,
    risesFromChair: 2,
    attemptsToArise: 2,
    immediateStanding: 2,
    standingBalance: 1,
    nudged: 1,
    eyesClosed: 1,
    turningSteps: 0,
    turningSteadiness: 0,
    sittingDown: 0,
    indication: 1,
    stepLengthRight: 1,
    stepLengthLeft: 1,
    footClearanceRight: 1,
    footClearanceLeft: 1,
    symmetry: 1,
    continuity: 1,
    path: 1,
    trunk: 1,
    walkingStance: 1,
  };
}