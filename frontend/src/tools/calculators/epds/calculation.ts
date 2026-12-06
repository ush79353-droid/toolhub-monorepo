/**
 * Edinburgh Postnatal Depression Scale (EPDS) — 10 items, past 7 days.
 *
 * Each item has four responses. Contributed item scores are 0–3; total 0–30.
 *
 * Cox et al. (1987) scoring key (option order as on the published scale):
 * - Items 1, 2, and 4: 0, 1, 2, 3 from the first to fourth response (positive-
 *   affect / low-anxiety wording at the top). Consumer guides sometimes call these
 *   “reverse-scored” relative to symptom-heavy items.
 * - Items 3 and 5–10: 3, 2, 1, 0 from first to fourth response (higher distress
 *   at the top).
 *
 * Common screening cut-offs (not diagnostic):
 * - Total ≥13: often cited as indicating probable depression warranting follow-up
 *   (Cox et al. 1987; many clinical guidelines).
 * - Totals 10–12: possible depression; further assessment may be appropriate.
 * - Total ≤9: depression less likely, but screening does not rule out illness.
 *
 * Some programs use ≥10 or >9 as alternate thresholds; prevalence and setting matter.
 *
 * Item 10 (self-harm ideation): any non-zero score or any answer other than
 * “Never” warrants urgent clinical attention regardless of total score.
 *
 * Screening aid only — not a diagnosis.
 *
 * Source: Cox JL, Holden JM, Sagovsky R. Detection of postnatal depression.
 * Development of the 10-item Edinburgh Postnatal Depression Scale. Br J Psychiatry.
 * 1987;150:782-786.
 */

import type {
  EpdsField,
  EpdsInput,
  EpdsItemScore,
  EpdsResult,
  EpdsRiskBand,
} from './types';

export type EpdsOption = { value: EpdsItemScore; label: string; points: number };

export interface EpdsQuestionDef {
  field: EpdsField;
  number: number;
  text: string;
  options: readonly EpdsOption[];
}

/** Cox 1987 — items 3 and 5–10: top response = 3 points. */
function symptomHeavyScores(
  labels: readonly [string, string, string, string],
): readonly EpdsOption[] {
  const points: EpdsItemScore[] = [3, 2, 1, 0];
  return labels.map((label, i) => ({
    value: i as EpdsItemScore,
    label,
    points: points[i]!,
  }));
}

/** Cox 1987 — items 1, 2, 4: top response = 0 points. */
function positiveAffectScores(
  labels: readonly [string, string, string, string],
): readonly EpdsOption[] {
  return labels.map((label, i) => ({
    value: i as EpdsItemScore,
    label,
    points: i as EpdsItemScore,
  }));
}

export const EPDS_QUESTIONS: readonly EpdsQuestionDef[] = [
  {
    field: 'item1',
    number: 1,
    text: 'I have been able to laugh and see the funny side of things',
    options: positiveAffectScores([
      'As much as I always could',
      'Not quite so much now',
      'Definitely not so much now',
      'Not at all',
    ]),
  },
  {
    field: 'item2',
    number: 2,
    text: 'I have looked forward with enjoyment to things',
    options: positiveAffectScores([
      'As much as I ever did',
      'Rather less than I used to',
      'Definitely less than I used to',
      'Hardly at all',
    ]),
  },
  {
    field: 'item3',
    number: 3,
    text: 'I have blamed myself unnecessarily when things went wrong',
    options: symptomHeavyScores([
      'Yes, most of the time',
      'Yes, some of the time',
      'Not very often',
      'No, never',
    ]),
  },
  {
    field: 'item4',
    number: 4,
    text: 'I have been anxious or worried for no good reason',
    options: positiveAffectScores([
      'No, not at all',
      'Hardly ever',
      'Yes, sometimes',
      'Yes, very often',
    ]),
  },
  {
    field: 'item5',
    number: 5,
    text: 'I have felt scared or panicky for no very good reason',
    options: symptomHeavyScores([
      'Yes, quite a lot',
      'Yes, sometimes',
      'No, not much',
      'No, not at all',
    ]),
  },
  {
    field: 'item6',
    number: 6,
    text: 'Things have been getting on top of me',
    options: symptomHeavyScores([
      'Yes, most of the time I haven’t been able to cope at all',
      'Yes, sometimes I haven’t been coping as well as usual',
      'No, most of the time I have coped quite well',
      'No, I have been coping as well as ever',
    ]),
  },
  {
    field: 'item7',
    number: 7,
    text: 'I have been so unhappy that I have had difficulty sleeping',
    options: symptomHeavyScores([
      'Yes, most of the time',
      'Yes, sometimes',
      'Not very often',
      'No, not at all',
    ]),
  },
  {
    field: 'item8',
    number: 8,
    text: 'I have felt sad or miserable',
    options: symptomHeavyScores([
      'Yes, most of the time',
      'Yes, quite often',
      'Not very often',
      'No, not at all',
    ]),
  },
  {
    field: 'item9',
    number: 9,
    text: 'I have been so unhappy that I have been crying',
    options: symptomHeavyScores([
      'Yes, most of the time',
      'Yes, quite often',
      'Only occasionally',
      'No, not at all',
    ]),
  },
  {
    field: 'item10',
    number: 10,
    text: 'The thought of harming myself has occurred to me',
    options: symptomHeavyScores([
      'Yes, quite often',
      'Sometimes',
      'Hardly ever',
      'Never',
    ]),
  },
] as const;

export const EPDS_TOTAL_MIN = 0;
export const EPDS_TOTAL_MAX = 30;

/** Commonly cited probable-depression threshold (Cox et al. 1987; many services). */
export const EPDS_PROBABLE_THRESHOLD = 13;

/** Upper bound of the “possible” band when using the 10–12 / ≤9 Cox-style bands. */
export const EPDS_POSSIBLE_UPPER = 12;

export const EPDS_TIMEFRAME_NOTE =
  'As you have felt during the past seven days (including today).';

export const DISCLAIMER =
  'Educational EPDS screening worksheet only. It does not diagnose depression or any other condition and does not replace care from a qualified perinatal or mental health professional. Your answers stay on your device and are not included in share links. If you are struggling, contact your clinician or local crisis services; in an emergency, call emergency services.';

export const ITEM10_SAFETY_NOTE =
  'You indicated thoughts of self-harm on item 10. This questionnaire cannot assess risk, but any endorsement other than “Never” needs prompt attention. Contact your clinician, a crisis line, or emergency services now if you are in danger or unsure where to turn.';

export function pointsForSelection(
  field: EpdsField,
  selected: EpdsItemScore,
): number {
  const question = EPDS_QUESTIONS.find((q) => q.field === field);
  if (!question) return 0;
  const option = question.options.find((o) => o.value === selected);
  return option?.points ?? 0;
}

export function sumEpdsScore(input: EpdsInput): number {
  let total = 0;
  for (const q of EPDS_QUESTIONS) {
    const selected = input[q.field];
    if (selected === null) continue;
    total += pointsForSelection(q.field, selected);
  }
  return total;
}

export function item10SelfHarmConcern(input: EpdsInput): boolean {
  const selected = input.item10;
  if (selected === null) return false;
  return selected !== 3;
}

export function riskBandForTotal(total: number): EpdsRiskBand {
  if (total >= EPDS_PROBABLE_THRESHOLD) return 'likely';
  if (total >= 10 && total <= EPDS_POSSIBLE_UPPER) return 'possible';
  return 'unlikely';
}

export function riskLabel(band: EpdsRiskBand): string {
  switch (band) {
    case 'likely':
      return `Score ≥${EPDS_PROBABLE_THRESHOLD} — probable depression screen`;
    case 'possible':
      return 'Score 10–12 — possible depression screen';
    default:
      return 'Score ≤9 — depression less likely on EPDS';
  }
}

export function riskNote(band: EpdsRiskBand, total: number): string {
  if (band === 'likely') {
    return `A total of ${EPDS_PROBABLE_THRESHOLD} or more on the EPDS is widely used to suggest probable depressive illness of varying severity and the need for further clinical assessment. This is screening, not a diagnosis.`;
  }
  if (band === 'possible') {
    return `Totals between 10 and 12 are often interpreted as possible depression; follow-up assessment may be appropriate (Cox et al. 1987). Your total is ${total}.`;
  }
  return `Totals of 9 or less are commonly interpreted as less likely depression on the EPDS, but a low score does not rule out distress or depression. Your total is ${total}.`;
}

export function calculateEpds(input: EpdsInput): EpdsResult | null {
  for (const q of EPDS_QUESTIONS) {
    if (input[q.field] === null) return null;
  }

  const total = sumEpdsScore(input);
  if (!Number.isFinite(total) || total < EPDS_TOTAL_MIN || total > EPDS_TOTAL_MAX) {
    return null;
  }

  const band = riskBandForTotal(total);
  const selfHarmConcern = item10SelfHarmConcern(input);

  return {
    total,
    formattedTotal: String(total),
    riskBand: band,
    riskLabel: riskLabel(band),
    riskNote: riskNote(band, total),
    selfHarmConcern,
    selfHarmNote: selfHarmConcern ? ITEM10_SAFETY_NOTE : null,
    disclaimer: DISCLAIMER,
  };
}