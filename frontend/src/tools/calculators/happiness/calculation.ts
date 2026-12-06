/**
 * Subjective Happiness Scale (SHS) — Lyubomirsky & Lepper (1999), 4 items, 1–7.
 *
 * Scoring (published key):
 * - Items 1–3: scored as selected (1 = low end of anchor, 7 = high end).
 * - Item 4: reverse-scored (1↔7, 2↔6, 3↔5, 4 unchanged), equivalent to 8 − raw.
 * - SHS score = arithmetic mean of the four item scores (range 1.0–7.0).
 *
 * Comparative self-report of subjective happiness — not a diagnosis or clinical
 * instrument. Norms vary by population; published college samples often cluster
 * near roughly 4.5–5.5 on the 1–7 mean.
 *
 * Source: Lyubomirsky S, Lepper HS. A measure of subjective happiness:
 * Preliminary reliability and construct validation. Soc Indic Res. 1999;46(2):137-155.
 */

import type { ShsInput, ShsItemScore, ShsResult } from './types';

export type ShsOption = { value: ShsItemScore; label: string };

export const SHS_ITEM_VALUES: readonly ShsItemScore[] = [1, 2, 3, 4, 5, 6, 7];

export const SHS_INSTRUCTION =
  'For each of the following statements or questions, please select the point on the scale that you feel most accurately describes you.';

export const SOURCE_CITATION =
  'Subjective Happiness Scale (SHS), Lyubomirsky & Lepper, Soc Indic Res 1999.';

export const DISCLAIMER =
  'Educational subjective happiness self-report only. It does not diagnose depression or any disorder and is not an objective clinical measure. Answers stay on your device and are not stored by this tool or included in share text.';

function opt(value: ShsItemScore, label: string): ShsOption {
  return { value, label };
}

function bipolarOptions(lowAnchor: string, highAnchor: string): readonly ShsOption[] {
  return SHS_ITEM_VALUES.map((value) => {
    if (value === 1) return opt(value, `1 — ${lowAnchor}`);
    if (value === 7) return opt(value, `7 — ${highAnchor}`);
    return opt(value, String(value));
  });
}

function extentOptions(): readonly ShsOption[] {
  return bipolarOptions('Not at all', 'A great deal');
}

export const SHS_GENERAL_HAPPY_OPTIONS = bipolarOptions(
  'Not a very happy person',
  'A very happy person',
);

export const SHS_PEERS_OPTIONS = bipolarOptions('Less happy', 'More happy');

export const SHS_EXTENT_OPTIONS = extentOptions();

export const SHS_QUESTIONS = [
  {
    field: 'generalHappy' as const,
    text: 'In general, I consider myself:',
    options: SHS_GENERAL_HAPPY_OPTIONS,
    anchorLow: 'Not a very happy person',
    anchorHigh: 'A very happy person',
  },
  {
    field: 'comparedToPeers' as const,
    text: 'Compared with most of my peers, I consider myself:',
    options: SHS_PEERS_OPTIONS,
    anchorLow: 'Less happy',
    anchorHigh: 'More happy',
  },
  {
    field: 'happyCharacterization' as const,
    text: 'Some people are generally very happy. They enjoy life regardless of what is going on, getting the most out of everything. To what extent does this characterization describe you?',
    options: SHS_EXTENT_OPTIONS,
    anchorLow: 'Not at all',
    anchorHigh: 'A great deal',
  },
  {
    field: 'unhappyCharacterization' as const,
    text: 'Some people are generally not very happy. Although they are not depressed, they never seem as happy as they might be. To what extent does this characterization describe you?',
    options: SHS_EXTENT_OPTIONS,
    anchorLow: 'Not at all',
    anchorHigh: 'A great deal',
    reverseScored: true as const,
  },
] as const;

export function isShsItemScore(value: number): value is ShsItemScore {
  return Number.isInteger(value) && value >= 1 && value <= 7;
}

/** Item 4 reverse key: 1↔7, 2↔6, 3↔5, 4 unchanged. */
export function reverseShsItem4(raw: ShsItemScore): ShsItemScore {
  const adjusted = (8 - raw) as number;
  if (!isShsItemScore(adjusted)) {
    throw new Error('SHS item 4 reverse score out of range');
  }
  return adjusted;
}

export function shsContributingScores(input: ShsInput): {
  item1: ShsItemScore;
  item2: ShsItemScore;
  item3: ShsItemScore;
  item4Adjusted: ShsItemScore;
} | null {
  const { generalHappy, comparedToPeers, happyCharacterization, unhappyCharacterization } =
    input;
  if (
    generalHappy === null ||
    comparedToPeers === null ||
    happyCharacterization === null ||
    unhappyCharacterization === null
  ) {
    return null;
  }
  return {
    item1: generalHappy,
    item2: comparedToPeers,
    item3: happyCharacterization,
    item4Adjusted: reverseShsItem4(unhappyCharacterization),
  };
}

export function meanShsScore(input: ShsInput): number | null {
  const scores = shsContributingScores(input);
  if (!scores) return null;
  return (
    (scores.item1 +
      scores.item2 +
      scores.item3 +
      scores.item4Adjusted) /
    4
  );
}

export function formatShsMean(mean: number): string {
  if (!Number.isFinite(mean)) return '—';
  const rounded = Math.round(mean * 100) / 100;
  return rounded.toFixed(2);
}

export function interpretationForMean(mean: number): {
  summary: string;
  note: string;
} {
  if (mean >= 6) {
    return {
      summary: 'Well above typical sample means',
      note: 'A mean near the top of the 1–7 scale reflects strongly endorsed happiness on all items (after reverse-scoring item 4). This is subjective comparison, not a guarantee of future mood.',
    };
  }
  if (mean >= 5) {
    return {
      summary: 'Above many published sample averages',
      note: 'Scores in this range are common among relatively happy volunteers in Lyubomirsky & Lepper validation samples, but norms differ by culture and context.',
    };
  }
  if (mean >= 4) {
    return {
      summary: 'Near typical research sample averages',
      note: 'Many college and community samples in the SHS development work cluster around roughly 4.5–5.5; your score is a snapshot of self-perceived happiness, not a fixed trait score.',
    };
  }
  if (mean >= 3) {
    return {
      summary: 'Below typical published sample means',
      note: 'Lower SHS means indicate less comparative subjective happiness on this scale. If low mood persists or affects daily life, consider speaking with a qualified professional.',
    };
  }
  return {
    summary: 'Low end of the SHS range',
    note: 'Very low means suggest strongly endorsed unhappiness on this self-report scale. This tool does not assess depression; seek clinical guidance if you are struggling.',
  };
}

export function calculateHappiness(input: ShsInput): ShsResult | null {
  const scores = shsContributingScores(input);
  const mean = meanShsScore(input);
  if (!scores || mean === null || !Number.isFinite(mean) || mean < 1 || mean > 7) {
    return null;
  }

  const { summary, note } = interpretationForMean(mean);

  return {
    item4Adjusted: scores.item4Adjusted,
    mean,
    formattedMean: formatShsMean(mean),
    interpretationSummary: summary,
    interpretationNote: note,
    sourceCitation: SOURCE_CITATION,
    disclaimer: DISCLAIMER,
  };
}