/**
 * Illustrative IELTS raw→band tables (40-question Listening / Reading).
 * Official thresholds can vary slightly by test version.
 */

export const TOTAL_QUESTIONS = 40;

export const CONVERSION_SOURCE =
  'Raw→band tables are commonly published approximates — confirm with official practice materials for your test version.';

type Range = readonly [min: number, max: number, band: number];

function expandRanges(ranges: readonly Range[]): readonly number[] {
  const out = Array.from({ length: TOTAL_QUESTIONS + 1 }, () => 0);
  for (const [min, max, band] of ranges) {
    for (let i = min; i <= max; i += 1) {
      out[i] = band;
    }
  }
  return out;
}

/** Listening — same for Academic and General Training. */
export const LISTENING_RANGES: readonly Range[] = [
  [39, 40, 9.0],
  [37, 38, 8.5],
  [35, 36, 8.0],
  [32, 34, 7.5],
  [30, 31, 7.0],
  [26, 29, 6.5],
  [23, 25, 6.0],
  [18, 22, 5.5],
  [16, 17, 5.0],
  [13, 15, 4.5],
  [10, 12, 4.0],
  [8, 9, 3.5],
  [6, 7, 3.0],
  [4, 5, 2.5],
  [2, 3, 2.0],
  [1, 1, 1.0],
  [0, 0, 0.0],
] as const;

export const ACADEMIC_READING_RANGES: readonly Range[] = [
  [39, 40, 9.0],
  [37, 38, 8.5],
  [35, 36, 8.0],
  [33, 34, 7.5],
  [30, 32, 7.0],
  [27, 29, 6.5],
  [23, 26, 6.0],
  [19, 22, 5.5],
  [15, 18, 5.0],
  [13, 14, 4.5],
  [10, 12, 4.0],
  [8, 9, 3.5],
  [6, 7, 3.0],
  [4, 5, 2.5],
  [2, 3, 2.0],
  [1, 1, 1.0],
  [0, 0, 0.0],
] as const;

export const GENERAL_READING_RANGES: readonly Range[] = [
  [40, 40, 9.0],
  [39, 39, 8.5],
  [38, 38, 8.0],
  [36, 37, 7.5],
  [34, 35, 7.0],
  [32, 33, 6.5],
  [30, 31, 6.0],
  [27, 29, 5.5],
  [23, 26, 5.0],
  [19, 22, 4.5],
  [15, 18, 4.0],
  [12, 14, 3.5],
  [9, 11, 3.0],
  [6, 8, 2.5],
  [4, 5, 2.0],
  [2, 3, 1.0],
  [0, 1, 0.0],
] as const;

export const LISTENING_TABLE = expandRanges(LISTENING_RANGES);
export const ACADEMIC_READING_TABLE = expandRanges(ACADEMIC_READING_RANGES);
export const GENERAL_READING_TABLE = expandRanges(GENERAL_READING_RANGES);

export const BAND_DESCRIPTORS: readonly {
  band: number;
  label: string;
  description: string;
}[] = [
  { band: 9, label: 'Expert User', description: 'Fully operational command of the language.' },
  { band: 8, label: 'Very Good User', description: 'Fully operational with only occasional inaccuracies.' },
  { band: 7, label: 'Good User', description: 'Operational command with occasional inaccuracies.' },
  { band: 6, label: 'Competent User', description: 'Generally effective command despite some inaccuracies.' },
  { band: 5, label: 'Modest User', description: 'Partial command; coping with overall meaning in most situations.' },
  { band: 4, label: 'Limited User', description: 'Basic competence limited to familiar situations.' },
  { band: 3, label: 'Extremely Limited User', description: 'Conveys and understands only general meaning in very familiar situations.' },
  { band: 2, label: 'Intermittent User', description: 'Great difficulty understanding spoken and written English.' },
  { band: 1, label: 'Non User', description: 'Essentially no ability to use the language beyond isolated words.' },
  { band: 0, label: 'Did not attempt the test', description: 'No assessable information provided.' },
] as const;
