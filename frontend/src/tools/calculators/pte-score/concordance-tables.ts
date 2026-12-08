/**
 * PTE Academic concordance & CEFR alignment — versioned reference data.
 *
 * Sources (do not invent missing cells):
 * - IELTS Academic overall concordance: Pearson “Establishing score concordance
 *   between the enhanced PTE Academic and IELTS Academic” (July 2025).
 * - CEFR overall ranges: Pearson PTE Academic Score Guide — Institution
 *   (July 2025) Appendix.
 * - TOEFL iBT: no updated Pearson PTE↔TOEFL concordance as of July 2025.
 *   Ranges below are CEFR-bridged from Pearson GSE alignment appendix (March 2017),
 *   citing Tannenbaum & Wylie (2008) TOEFL↔CEFR cuts — approximate only.
 */

export const CONCORDANCE_VERSION = 'pearson-pte-academic-july-2025' as const;

export const CONCORDANCE_SOURCE =
  'IELTS: Pearson PTE Academic–IELTS Academic concordance (July 2025). CEFR: Pearson PTE Academic Score Guide (July 2025). TOEFL iBT: CEFR-bridged approximate ranges from Pearson GSE alignment (March 2017); Pearson has not yet published an updated direct PTE–TOEFL table.';

export const PTE_MIN = 10;
export const PTE_MAX = 90;

export interface ScoreRange {
  readonly min: number;
  readonly max: number;
}

export interface IeltsConcordanceRow {
  readonly ieltsBand: number;
  readonly pteMin: number;
  readonly pteMax: number;
}

/** Overall PTE → IELTS Academic (July 2025). Scores below 24 have no published IELTS row. */
export const IELTS_OVERALL_CONCORDANCE: readonly IeltsConcordanceRow[] = [
  { ieltsBand: 4.5, pteMin: 24, pteMax: 30 },
  { ieltsBand: 5.0, pteMin: 31, pteMax: 38 },
  { ieltsBand: 5.5, pteMin: 39, pteMax: 46 },
  { ieltsBand: 6.0, pteMin: 47, pteMax: 54 },
  { ieltsBand: 6.5, pteMin: 55, pteMax: 62 },
  { ieltsBand: 7.0, pteMin: 63, pteMax: 70 },
  { ieltsBand: 7.5, pteMin: 71, pteMax: 78 },
  { ieltsBand: 8.0, pteMin: 79, pteMax: 85 },
  { ieltsBand: 8.5, pteMin: 86, pteMax: 89 },
  { ieltsBand: 9.0, pteMin: 90, pteMax: 90 },
] as const;

export interface CefrAlignmentRow {
  readonly level: string;
  readonly label: string;
  readonly pteMin: number;
  readonly pteMax: number;
  readonly description: string;
}

/** PTE Academic overall → CEFR (Pearson Score Guide July 2025 appendix). */
export const CEFR_ALIGNMENT: readonly CefrAlignmentRow[] = [
  {
    level: 'A1 or below',
    label: 'Beginner',
    pteMin: 10,
    pteMax: 29,
    description:
      'Insufficient for academic participation; limited everyday English.',
  },
  {
    level: 'A2',
    label: 'Elementary',
    pteMin: 30,
    pteMax: 42,
    description:
      'Insufficient for academic-level participation; basic everyday English.',
  },
  {
    level: 'B1',
    label: 'Intermediate',
    pteMin: 43,
    pteMax: 58,
    description:
      'Can manage everyday situations independently; typically needs more English for full university study.',
  },
  {
    level: 'B2',
    label: 'Upper Intermediate',
    pteMin: 59,
    pteMax: 75,
    description:
      'Typically able to follow academic instruction and participate in coursework and student life.',
  },
  {
    level: 'C1',
    label: 'Advanced',
    pteMin: 76,
    pteMax: 84,
    description:
      'Can comfortably participate in demanding academic and postgraduate activities.',
  },
  {
    level: 'C2',
    label: 'Proficient',
    pteMin: 85,
    pteMax: 90,
    description:
      'Highly proficient; comfortable with academic activities at all levels.',
  },
] as const;

export interface ToeflCefrBridgeRow {
  readonly cefrLevel: string;
  readonly toeflMin: number;
  readonly toeflMax: number;
}

/**
 * TOEFL iBT ranges aligned to CEFR in Pearson GSE appendix (March 2017),
 * from Tannenbaum & Wylie (2008). A1/A2/C2 have no published TOEFL score band here.
 */
export const TOEFL_CEFR_BRIDGE: readonly ToeflCefrBridgeRow[] = [
  { cefrLevel: 'B1', toeflMin: 57, toeflMax: 86 },
  { cefrLevel: 'B2', toeflMin: 87, toeflMax: 109 },
  { cefrLevel: 'C1', toeflMin: 110, toeflMax: 120 },
] as const;

/** Guide comparison table rows (PTE overall ranges with published comparisons). */
export interface ComparisonTableRow {
  readonly pteLabel: string;
  readonly pteMin: number;
  readonly pteMax: number;
  readonly cefr: string;
  readonly ielts: string;
  readonly toefl: string;
}

export const COMPARISON_TABLE_ROWS: readonly ComparisonTableRow[] = [
  {
    pteLabel: '10–23',
    pteMin: 10,
    pteMax: 23,
    cefr: 'A1 or below',
    ielts: '—',
    toefl: '—',
  },
  {
    pteLabel: '24–30',
    pteMin: 24,
    pteMax: 30,
    cefr: 'A1 or below / A2†',
    ielts: '4.5',
    toefl: '—',
  },
  {
    pteLabel: '31–38',
    pteMin: 31,
    pteMax: 38,
    cefr: 'A2',
    ielts: '5.0',
    toefl: '—',
  },
  {
    pteLabel: '39–42',
    pteMin: 39,
    pteMax: 42,
    cefr: 'A2',
    ielts: '5.5',
    toefl: '—',
  },
  {
    pteLabel: '43–46',
    pteMin: 43,
    pteMax: 46,
    cefr: 'B1',
    ielts: '5.5',
    toefl: '57–86*',
  },
  {
    pteLabel: '47–54',
    pteMin: 47,
    pteMax: 54,
    cefr: 'B1',
    ielts: '6.0',
    toefl: '57–86*',
  },
  {
    pteLabel: '55–58',
    pteMin: 55,
    pteMax: 58,
    cefr: 'B1',
    ielts: '6.5',
    toefl: '57–86*',
  },
  {
    pteLabel: '59–62',
    pteMin: 59,
    pteMax: 62,
    cefr: 'B2',
    ielts: '6.5',
    toefl: '87–109*',
  },
  {
    pteLabel: '63–70',
    pteMin: 63,
    pteMax: 70,
    cefr: 'B2',
    ielts: '7.0',
    toefl: '87–109*',
  },
  {
    pteLabel: '71–75',
    pteMin: 71,
    pteMax: 75,
    cefr: 'B2',
    ielts: '7.5',
    toefl: '87–109*',
  },
  {
    pteLabel: '76–78',
    pteMin: 76,
    pteMax: 78,
    cefr: 'C1',
    ielts: '7.5',
    toefl: '110–120*',
  },
  {
    pteLabel: '79–84',
    pteMin: 79,
    pteMax: 84,
    cefr: 'C1',
    ielts: '8.0',
    toefl: '110–120*',
  },
  {
    pteLabel: '85',
    pteMin: 85,
    pteMax: 85,
    cefr: 'C2',
    ielts: '8.0',
    toefl: '—‡',
  },
  {
    pteLabel: '86–89',
    pteMin: 86,
    pteMax: 89,
    cefr: 'C2',
    ielts: '8.5',
    toefl: '—‡',
  },
  {
    pteLabel: '90',
    pteMin: 90,
    pteMax: 90,
    cefr: 'C2',
    ielts: '9.0',
    toefl: '—‡',
  },
] as const;
