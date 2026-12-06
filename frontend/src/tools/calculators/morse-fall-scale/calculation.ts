/**
 * Morse Fall Scale (Morse, Morse Fall Scale, nursing fall-risk screening).
 *
 * Item weights (standard Morse scoring):
 * - History of falling: yes 25 / no 0
 * - Secondary diagnosis: yes 15 / no 0
 * - Ambulatory aid: none/bed rest/nurse assist 0; crutches/cane/walker 15; furniture 30
 * - Intravenous therapy / heparin lock: yes 20 / no 0
 * - Gait: normal/bed rest/wheelchair 0; weak 10; impaired 20
 * - Mental status: oriented to own ability 0; overestimates/forgets limitations 15
 *
 * Total range 0–125.
 *
 * Educational risk bands (AHRQ hospital fall prevention toolkit / common teaching cutoffs;
 * facilities may use different thresholds):
 * - 0–24: Low risk
 * - 25–45: Medium (moderate) risk
 * - >45 (46–125): High risk
 *
 * Sources:
 * - Morse JM, Morse RM, Tylko SJ. Development of a scale to identify the
 *   fall-prone patient. Can J Aging 1989;8(4):366-377.
 * - AHRQ Preventing Falls in Hospitals toolkit (PDF)
 *   https://www.ahrq.gov/sites/default/files/publications2/files/fallpxtoolkit-update.pdf
 *
 * Screening aid for trained clinical use — observe the patient and follow facility
 * protocol. Does not diagnose fall risk alone or prescribe interventions.
 */

import type {
  AmbulatoryAid,
  GaitStatus,
  MentalStatus,
  MorseBand,
  MorseInput,
  MorseItemScore,
  MorseResult,
} from './types';

export const MORSE_MIN_TOTAL = 0;
export const MORSE_MAX_TOTAL = 125;

export const HISTORY_POINTS = { yes: 25, no: 0 } as const;
export const SECONDARY_DIAGNOSIS_POINTS = { yes: 15, no: 0 } as const;
export const IV_THERAPY_POINTS = { yes: 20, no: 0 } as const;

export const AMBULATORY_AID_POINTS: Record<AmbulatoryAid, number> = {
  none: 0,
  crutches: 15,
  furniture: 30,
};

export const GAIT_POINTS: Record<GaitStatus, number> = {
  normal: 0,
  weak: 10,
  impaired: 20,
};

export const MENTAL_STATUS_POINTS: Record<MentalStatus, number> = {
  oriented: 0,
  overestimates: 15,
};

export const YES_NO_OPTIONS = [
  { value: true as const, label: 'Yes' },
  { value: false as const, label: 'No' },
];

export const AMBULATORY_AID_OPTIONS = [
  {
    value: 'none' as const,
    label: 'None / bed rest / nurse assist',
    points: AMBULATORY_AID_POINTS.none,
  },
  {
    value: 'crutches' as const,
    label: 'Crutches / cane / walker',
    points: AMBULATORY_AID_POINTS.crutches,
  },
  {
    value: 'furniture' as const,
    label: 'Furniture',
    points: AMBULATORY_AID_POINTS.furniture,
  },
];

export const GAIT_OPTIONS = [
  {
    value: 'normal' as const,
    label: 'Normal / bed rest / wheelchair',
    points: GAIT_POINTS.normal,
  },
  { value: 'weak' as const, label: 'Weak', points: GAIT_POINTS.weak },
  {
    value: 'impaired' as const,
    label: 'Impaired',
    points: GAIT_POINTS.impaired,
  },
];

export const MENTAL_STATUS_OPTIONS = [
  {
    value: 'oriented' as const,
    label: 'Oriented to own ability',
    points: MENTAL_STATUS_POINTS.oriented,
  },
  {
    value: 'overestimates' as const,
    label: 'Overestimates / forgets limitations',
    points: MENTAL_STATUS_POINTS.overestimates,
  },
];

/** Authoritative weights for docs and tests. */
export const MORSE_SCORING_TABLE = [
  { variable: 'History of falling (immediate or previous)', yes: 25, no: 0 },
  {
    variable: 'Secondary diagnosis (2 or more medical diagnoses)',
    yes: 15,
    no: 0,
  },
  { variable: 'Intravenous therapy / heparin lock', yes: 20, no: 0 },
  {
    variable: 'Ambulatory aid',
    choices: [
      { label: 'None / bed rest / nurse assist', points: 0 },
      { label: 'Crutches / cane / walker', points: 15 },
      { label: 'Furniture', points: 30 },
    ],
  },
  {
    variable: 'Gait',
    choices: [
      { label: 'Normal / bed rest / wheelchair', points: 0 },
      { label: 'Weak', points: 10 },
      { label: 'Impaired', points: 20 },
    ],
  },
  {
    variable: 'Mental status',
    choices: [
      { label: 'Oriented to own ability', points: 0 },
      { label: 'Overestimates / forgets limitations', points: 15 },
    ],
  },
] as const;

export const ITEM_LABELS = {
  historyOfFalling: 'History of falling',
  secondaryDiagnosis: 'Secondary diagnosis',
  intravenousTherapy: 'Intravenous therapy / heparin lock',
  ambulatoryAid: 'Ambulatory aid',
  gait: 'Gait',
  mentalStatus: 'Mental status',
} as const;

const BAND_LABEL: Record<MorseBand, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export function bandLabel(band: MorseBand): string {
  return BAND_LABEL[band];
}

export function binaryPoints(yes: boolean, yesPoints: number): number {
  return yes ? yesPoints : 0;
}

export function scoreMorseItems(input: MorseInput): MorseItemScore[] | null {
  if (
    input.historyOfFalling === null ||
    input.secondaryDiagnosis === null ||
    input.intravenousTherapy === null ||
    input.ambulatoryAid === null ||
    input.gait === null ||
    input.mentalStatus === null
  ) {
    return null;
  }

  return [
    {
      key: 'historyOfFalling',
      label: ITEM_LABELS.historyOfFalling,
      points: binaryPoints(input.historyOfFalling, HISTORY_POINTS.yes),
    },
    {
      key: 'secondaryDiagnosis',
      label: ITEM_LABELS.secondaryDiagnosis,
      points: binaryPoints(
        input.secondaryDiagnosis,
        SECONDARY_DIAGNOSIS_POINTS.yes,
      ),
    },
    {
      key: 'ambulatoryAid',
      label: ITEM_LABELS.ambulatoryAid,
      points: AMBULATORY_AID_POINTS[input.ambulatoryAid],
    },
    {
      key: 'intravenousTherapy',
      label: ITEM_LABELS.intravenousTherapy,
      points: binaryPoints(input.intravenousTherapy, IV_THERAPY_POINTS.yes),
    },
    {
      key: 'gait',
      label: ITEM_LABELS.gait,
      points: GAIT_POINTS[input.gait],
    },
    {
      key: 'mentalStatus',
      label: ITEM_LABELS.mentalStatus,
      points: MENTAL_STATUS_POINTS[input.mentalStatus],
    },
  ];
}

export function sumMorsePoints(items: MorseItemScore[]): number {
  return items.reduce((sum, row) => sum + row.points, 0);
}

/**
 * AHRQ / prompt bands: 0–24 low; 25–45 medium; >45 high (45 remains medium).
 */
export function classifyMorse(total: number): MorseBand | null {
  if (
    !Number.isFinite(total) ||
    total < MORSE_MIN_TOTAL ||
    total > MORSE_MAX_TOTAL
  ) {
    return null;
  }
  if (total <= 24) return 'low';
  if (total <= 45) return 'medium';
  return 'high';
}

export function preventionGuidance(band: MorseBand): string {
  switch (band) {
    case 'low':
      return 'It is commonly recommended to use fall-prevention interventions tailored to low fall risk and continue routine observation per unit protocol.';
    case 'medium':
      return 'It is commonly recommended to implement standard (moderate-risk) fall-prevention interventions and reassess per facility protocol.';
    case 'high':
      return 'It is commonly recommended to implement high-risk fall-prevention interventions (enhanced surveillance and individualized planning) per facility protocol.';
  }
}

export function interpretationSentence(total: number, band: MorseBand): string {
  const pointsWord = total === 1 ? 'point' : 'points';
  const riskWord =
    band === 'medium' ? 'medium (moderate)' : bandLabel(band).toLowerCase();
  return `According to the score of ${total} ${pointsWord}, the patient has ${riskWord} fall risk on this scale.`;
}

/** All zero-weight selections → total 0, low risk. */
export function zeroRiskFixture(): MorseInput {
  return {
    historyOfFalling: false,
    secondaryDiagnosis: false,
    intravenousTherapy: false,
    ambulatoryAid: 'none',
    gait: 'normal',
    mentalStatus: 'oriented',
  };
}

/** Maximum Morse total → 125, high risk. */
export function maximumRiskFixture(): MorseInput {
  return {
    historyOfFalling: true,
    secondaryDiagnosis: true,
    intravenousTherapy: true,
    ambulatoryAid: 'furniture',
    gait: 'impaired',
    mentalStatus: 'overestimates',
  };
}

export function calculateMorse(input: MorseInput): MorseResult | null {
  const itemScores = scoreMorseItems(input);
  if (!itemScores) return null;
  const total = sumMorsePoints(itemScores);
  const band = classifyMorse(total);
  if (!band) return null;
  return {
    itemScores,
    total,
    band,
    bandLabel: bandLabel(band),
    interpretationSentence: interpretationSentence(total, band),
    preventionGuidance: preventionGuidance(band),
    disclaimer:
      'The Morse Fall Scale supports trained clinical screening for fall risk. Risk labels and action thresholds vary by institution — confirm with your unit protocol. This tool does not diagnose fall risk alone or prescribe care. Patient data are not stored.',
  };
}
