/**
 * SNAP-IV 26-Item Teacher and Parent Rating Scale (Swanson, Nolan, and Pelham).
 *
 * Abbreviated DSM-IV symptom checklist for child/adolescent ADHD and ODD:
 *   Items 1–9   — Inattention
 *   Items 10–18 — Hyperactivity/Impulsivity
 *   Items 19–26 — Opposition/Defiance (ODD)
 *
 * Each item is rated 0–3:
 *   0 Not at all
 *   1 Just a little
 *   2 Quite a bit
 *   3 Very much
 *
 * Subscale severity (sum of item scores) — suggested guideline on the instrument:
 *   Inattention & Hyperactivity/Impulsivity (each max 27):
 *     &lt;13 — not clinically significant; 13–17 mild; 18–22 moderate; 23–27 severe
 *   Opposition/Defiance (max 24):
 *     &lt;8 — not clinically significant; 8–13 mild; 14–18 moderate; 19–24 severe
 *
 * Symptom counts (CADDRA / DSM-IV teaching screen): an item “counts” when rated 2 or 3.
 *   ADHD suggested if inattention count ≥6/9 OR hyperactivity count ≥6/9
 *   ODD suggested if opposition count ≥4/8
 *
 * Combined inattention + hyperactivity severity total (max 54, CADDRA teaching bands):
 *   &lt;18 — not clinically significant; 18–27 mild; 28–39 moderate; ≥40 severe
 *
 * Source: Swanson JM. SNAP-IV 26-Item Teacher and Parent Rating Scale. University of
 * California, Irvine (revised DSM-IV symptom items). Scoring guide reproduced in
 * UCSF CAPPS materials and CADDRA ADHD TrEAT SNAP-IV-26 Scoring Guide (2025).
 *
 * Screening aid only — not a diagnosis. Intended for parent/teacher rating of youths;
 * not validated for self-administration without adaptation.
 */

import type {
  SnapAdhdScreenSummary,
  SnapCombinedAdhdResult,
  SnapScoreField,
  SnapScoreInput,
  SnapScoreItemScore,
  SnapScoreResult,
  SnapSeverityBand,
  SnapSubscaleResult,
} from './types';
import {
  HYPERACTIVITY_FIELDS,
  INATTENTION_FIELDS,
  OPPOSITION_FIELDS,
} from './types';

export type SnapOption = { value: SnapScoreItemScore; label: string };

function opt(value: SnapScoreItemScore, label: string): SnapOption {
  return { value, label };
}

export const SNAP_FREQUENCY_OPTIONS = [
  opt(0, 'Not at all'),
  opt(1, 'Just a little'),
  opt(2, 'Quite a bit'),
  opt(3, 'Very much'),
] as const;

export const SNAP_ITEM_COUNT = 26;

export const ADHD_SYMPTOM_COUNT_THRESHOLD = 6;
export const ODD_SYMPTOM_COUNT_THRESHOLD = 4;

export const DISCLAIMER =
  'Educational SNAP-IV scoring worksheet only. It does not diagnose ADHD, ODD, or any other condition and does not replace evaluation by a qualified clinician. Ratings should reflect parent or teacher observation of a child or adolescent, not casual self-report. Answers stay on your device and are not stored by this tool.';

export const SOURCE_NOTE =
  'SNAP-IV 26 (Swanson, Nolan, and Pelham) — UCSF/CAPPS instrument text and subscale severity bands; symptom-count rules from CADDRA SNAP-IV-26 Scoring Guide (2025).';

export interface SnapQuestionDef {
  field: SnapScoreField;
  number: number;
  text: string;
  subscale: 'inattention' | 'hyperactivity' | 'opposition';
}

export const SNAP_QUESTIONS: readonly SnapQuestionDef[] = [
  {
    field: 'inattention1',
    number: 1,
    subscale: 'inattention',
    text: 'Often fails to give close attention to details or makes careless mistakes in schoolwork or tasks',
  },
  {
    field: 'inattention2',
    number: 2,
    subscale: 'inattention',
    text: 'Often has difficulty sustaining attention in tasks or play activities',
  },
  {
    field: 'inattention3',
    number: 3,
    subscale: 'inattention',
    text: 'Often does not seem to listen when spoken to directly',
  },
  {
    field: 'inattention4',
    number: 4,
    subscale: 'inattention',
    text: 'Often does not follow through on instructions and fails to finish schoolwork, chores, or duties',
  },
  {
    field: 'inattention5',
    number: 5,
    subscale: 'inattention',
    text: 'Often has difficulty organizing tasks and activities',
  },
  {
    field: 'inattention6',
    number: 6,
    subscale: 'inattention',
    text: 'Often avoids, dislikes, or reluctantly engages in tasks requiring sustained mental effort',
  },
  {
    field: 'inattention7',
    number: 7,
    subscale: 'inattention',
    text: 'Often loses things necessary for activities (e.g., toys, school assignments, pencils or books)',
  },
  {
    field: 'inattention8',
    number: 8,
    subscale: 'inattention',
    text: 'Often is distracted by extraneous stimuli',
  },
  {
    field: 'inattention9',
    number: 9,
    subscale: 'inattention',
    text: 'Often is forgetful in daily activities',
  },
  {
    field: 'hyperactivity1',
    number: 10,
    subscale: 'hyperactivity',
    text: 'Often fidgets with hands or feet or squirms in seat',
  },
  {
    field: 'hyperactivity2',
    number: 11,
    subscale: 'hyperactivity',
    text: 'Often leaves seat in classroom or in other situations in which remaining seated is expected',
  },
  {
    field: 'hyperactivity3',
    number: 12,
    subscale: 'hyperactivity',
    text: 'Often runs about or climbs excessively in situations in which it is inappropriate',
  },
  {
    field: 'hyperactivity4',
    number: 13,
    subscale: 'hyperactivity',
    text: 'Often has difficulty playing or engaging in leisure activities quietly',
  },
  {
    field: 'hyperactivity5',
    number: 14,
    subscale: 'hyperactivity',
    text: 'Often is "on the go" or often acts as if "driven by a motor"',
  },
  {
    field: 'hyperactivity6',
    number: 15,
    subscale: 'hyperactivity',
    text: 'Often talks excessively',
  },
  {
    field: 'hyperactivity7',
    number: 16,
    subscale: 'hyperactivity',
    text: 'Often blurts out answers before questions have been completed',
  },
  {
    field: 'hyperactivity8',
    number: 17,
    subscale: 'hyperactivity',
    text: 'Often has difficulty awaiting turn',
  },
  {
    field: 'hyperactivity9',
    number: 18,
    subscale: 'hyperactivity',
    text: 'Often interrupts or intrudes on others (e.g., butts into conversations/games)',
  },
  {
    field: 'opposition1',
    number: 19,
    subscale: 'opposition',
    text: 'Often loses temper',
  },
  {
    field: 'opposition2',
    number: 20,
    subscale: 'opposition',
    text: 'Often argues with adults',
  },
  {
    field: 'opposition3',
    number: 21,
    subscale: 'opposition',
    text: 'Often actively defies or refuses adult requests or rules',
  },
  {
    field: 'opposition4',
    number: 22,
    subscale: 'opposition',
    text: 'Often deliberately does things that annoy other people',
  },
  {
    field: 'opposition5',
    number: 23,
    subscale: 'opposition',
    text: 'Often blames others for his or her mistakes or misbehaviour',
  },
  {
    field: 'opposition6',
    number: 24,
    subscale: 'opposition',
    text: 'Often is touchy or easily annoyed by others',
  },
  {
    field: 'opposition7',
    number: 25,
    subscale: 'opposition',
    text: 'Often is angry and resentful',
  },
  {
    field: 'opposition8',
    number: 26,
    subscale: 'opposition',
    text: 'Often is spiteful or vindictive',
  },
];

function sumFields(
  input: SnapScoreInput,
  fields: readonly SnapScoreField[],
): number {
  return fields.reduce((sum, key) => sum + (input[key] ?? 0), 0);
}

export function countSymptomsRatedModerateOrHigher(
  input: SnapScoreInput,
  fields: readonly SnapScoreField[],
): number {
  return fields.filter((key) => {
    const v = input[key];
    return v === 2 || v === 3;
  }).length;
}

function severityBandNineItem(total: number): SnapSeverityBand {
  if (total < 13) return 'notSignificant';
  if (total <= 17) return 'mild';
  if (total <= 22) return 'moderate';
  return 'severe';
}

function severityBandOdd(total: number): SnapSeverityBand {
  if (total < 8) return 'notSignificant';
  if (total <= 13) return 'mild';
  if (total <= 18) return 'moderate';
  return 'severe';
}

function severityBandCombinedAdhd(total: number): SnapSeverityBand {
  if (total < 18) return 'notSignificant';
  if (total <= 27) return 'mild';
  if (total <= 39) return 'moderate';
  return 'severe';
}

export function severityLabel(band: SnapSeverityBand): string {
  switch (band) {
    case 'notSignificant':
      return 'Symptoms not clinically significant';
    case 'mild':
      return 'Mild symptoms';
    case 'moderate':
      return 'Moderate symptoms';
    case 'severe':
      return 'Severe symptoms';
  }
}

function subscaleSeverityNote(
  subscaleName: string,
  band: SnapSeverityBand,
  maxTotal: number,
): string {
  const base = `Subscale severity bands for ${subscaleName} follow the suggested SNAP-IV scoring guideline on the Swanson instrument (sum 0–${maxTotal}). They describe symptom burden on the scale, not a formal diagnosis.`;
  if (band === 'notSignificant') {
    return `${base} Lower scores do not rule out ADHD or related difficulties in every child.`;
  }
  return base;
}

function buildSubscale(
  label: string,
  subscaleName: string,
  input: SnapScoreInput,
  fields: readonly SnapScoreField[],
  maxTotal: number,
  bandFn: (total: number) => SnapSeverityBand,
): SnapSubscaleResult {
  const total = sumFields(input, fields);
  const band = bandFn(total);
  const symptomCount = countSymptomsRatedModerateOrHigher(input, fields);
  const averageRating = total / fields.length;

  return {
    label,
    total,
    maxTotal,
    formattedTotal: String(total),
    severityBand: band,
    severityLabel: severityLabel(band),
    severityNote: subscaleSeverityNote(subscaleName, band, maxTotal),
    symptomCount,
    symptomCountMax: fields.length,
    averageRating,
    formattedAverage: averageRating.toFixed(2),
  };
}

function buildAdhdScreen(
  ia: SnapSubscaleResult,
  hi: SnapSubscaleResult,
  od: SnapSubscaleResult,
): SnapAdhdScreenSummary {
  const iaMeets = ia.symptomCount >= ADHD_SYMPTOM_COUNT_THRESHOLD;
  const hiMeets = hi.symptomCount >= ADHD_SYMPTOM_COUNT_THRESHOLD;
  const odMeets = od.symptomCount >= ODD_SYMPTOM_COUNT_THRESHOLD;

  let adhdScreenLabel: string;
  if (iaMeets && hiMeets) {
    adhdScreenLabel =
      'Teaching screen: combined ADHD pattern (≥6/9 inattention and ≥6/9 hyperactivity rated quite a bit or very much)';
  } else if (iaMeets) {
    adhdScreenLabel =
      'Teaching screen: predominantly inattentive pattern (≥6/9 inattention; hyperactivity count below 6)';
  } else if (hiMeets) {
    adhdScreenLabel =
      'Teaching screen: predominantly hyperactive-impulsive pattern (≥6/9 hyperactivity; inattention count below 6)';
  } else if (ia.symptomCount + hi.symptomCount > 0) {
    adhdScreenLabel =
      'Below common DSM-IV–aligned symptom-count screen (fewer than 6 of 9 in either ADHD domain rated quite a bit or very much)';
  } else {
    adhdScreenLabel =
      'No items rated quite a bit or very much in ADHD domains';
  }

  const adhdScreenNote =
    'Symptom counts treat ratings of 2 (quite a bit) or 3 (very much) as present, per CADDRA SNAP-IV-26 guidance. Count rules are screening aids for children/adolescents and are not a diagnosis.';

  let oddScreenLabel: string;
  if (odMeets) {
    oddScreenLabel =
      'Teaching screen: oppositional defiant pattern (≥4/8 opposition items rated quite a bit or very much)';
  } else {
    oddScreenLabel =
      'Below common ODD symptom-count screen (<4/8 opposition items rated quite a bit or very much)';
  }

  const oddScreenNote =
    'ODD symptom counts are often reviewed alongside ADHD ratings because opposition symptoms frequently co-occur; this does not diagnose ODD.';

  return {
    inattentionCountMeetsThreshold: iaMeets,
    hyperactivityCountMeetsThreshold: hiMeets,
    oddCountMeetsThreshold: odMeets,
    adhdScreenLabel,
    adhdScreenNote,
    oddScreenLabel,
    oddScreenNote,
  };
}

function buildCombinedAdhd(
  inattention: SnapSubscaleResult,
  hyperactivity: SnapSubscaleResult,
): SnapCombinedAdhdResult {
  const total = inattention.total + hyperactivity.total;
  const maxTotal = inattention.maxTotal + hyperactivity.maxTotal;
  const band = severityBandCombinedAdhd(total);

  return {
    total,
    maxTotal,
    formattedTotal: String(total),
    severityBand: band,
    severityLabel: severityLabel(band),
    severityNote:
      'Combined inattention + hyperactivity severity (max 54) uses teaching bands from the CADDRA SNAP-IV-26 Scoring Guide: <18 not clinically significant, 18–27 mild, 28–39 moderate, ≥40 severe. Opposition items are excluded from this total.',
  };
}

export function calculateSnapScore(input: SnapScoreInput): SnapScoreResult | null {
  const inattention = buildSubscale(
    'Inattention subset score',
    'inattention',
    input,
    INATTENTION_FIELDS,
    27,
    severityBandNineItem,
  );
  const hyperactivity = buildSubscale(
    'Hyperactivity/Impulsivity subset score',
    'hyperactivity/impulsivity',
    input,
    HYPERACTIVITY_FIELDS,
    27,
    severityBandNineItem,
  );
  const opposition = buildSubscale(
    'Opposition/Defiance subset score',
    'opposition/defiance',
    input,
    OPPOSITION_FIELDS,
    24,
    severityBandOdd,
  );

  const combinedAdhd = buildCombinedAdhd(inattention, hyperactivity);
  const screen = buildAdhdScreen(inattention, hyperactivity, opposition);

  return {
    inattention,
    hyperactivity,
    opposition,
    combinedAdhd,
    screen,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}