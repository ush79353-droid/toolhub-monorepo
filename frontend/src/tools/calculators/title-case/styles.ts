/**
 * Style-guide minor-word lists for title capitalization.
 * Approximate editorial conventions — not a substitute for official manuals.
 */

export type TitleStyle = 'ap' | 'apa' | 'chicago' | 'mla' | 'custom';

export const TITLE_STYLE_OPTIONS: readonly {
  value: TitleStyle;
  label: string;
}[] = [
  { value: 'ap', label: 'AP (news, media & online content)' },
  { value: 'apa', label: 'APA' },
  { value: 'chicago', label: 'Chicago' },
  { value: 'mla', label: 'MLA' },
  { value: 'custom', label: 'Custom Title Case' },
];

/** Articles + coordinating conjunctions (shared). */
const ARTICLES_AND_COORDINATORS = [
  'a',
  'an',
  'the',
  'and',
  'but',
  'or',
  'nor',
  'for',
  'so',
  'yet',
] as const;

/** Short prepositions / particles commonly lowercased. */
const SHORT_PREPOSITIONS = [
  'as',
  'at',
  'by',
  'in',
  'of',
  'on',
  'to',
  'up',
  'via',
  'per',
  'vs',
] as const;

/**
 * Longer prepositions Chicago/MLA/AP-house lowercase mid-title
 * (matches product running example: “…Walk with Data…”).
 */
const LONG_PREPOSITIONS = [
  'with',
  'from',
  'into',
  'onto',
  'upon',
  'over',
  'under',
  'after',
  'before',
  'between',
  'among',
  'against',
  'during',
  'without',
  'within',
  'through',
  'across',
  'around',
  'about',
  'above',
  'below',
  'beside',
  'besides',
  'beyond',
  'inside',
  'outside',
  'toward',
  'towards',
  'until',
  'unlike',
  'versus',
] as const;

function setOf(...groups: readonly (readonly string[])[]): ReadonlySet<string> {
  return new Set(groups.flat().map((w) => w.toLowerCase()));
}

/**
 * AP (product convention): lowercase articles, coordinators, and
 * prepositions (including common longer ones such as “with”).
 * Official AP also capitalizes many 4+ letter words; we document the gap.
 */
export const AP_MINOR_WORDS = setOf(
  ARTICLES_AND_COORDINATORS,
  SHORT_PREPOSITIONS,
  LONG_PREPOSITIONS
);

/**
 * APA: lowercase short (≤3 letter) articles, coordinators, prepositions.
 * Words of four or more letters are capitalized (e.g. With).
 */
export const APA_MINOR_WORDS = setOf(
  ARTICLES_AND_COORDINATORS,
  SHORT_PREPOSITIONS
);

/** Chicago: articles, coordinating conjunctions, prepositions (any length). */
export const CHICAGO_MINOR_WORDS = setOf(
  ARTICLES_AND_COORDINATORS,
  SHORT_PREPOSITIONS,
  LONG_PREPOSITIONS
);

/** MLA: same minor-word posture as Chicago for titles. */
export const MLA_MINOR_WORDS = CHICAGO_MINOR_WORDS;

/**
 * Custom default: capitalize most words; keep classic short minors lowercase
 * (does not lowercase “over” / “with” so fox-dog demo matches Capital Title).
 */
export const CUSTOM_MINOR_WORDS = setOf(
  ARTICLES_AND_COORDINATORS,
  SHORT_PREPOSITIONS
);

export function minorWordsForStyle(style: TitleStyle): ReadonlySet<string> {
  switch (style) {
    case 'ap':
      return AP_MINOR_WORDS;
    case 'apa':
      return APA_MINOR_WORDS;
    case 'chicago':
      return CHICAGO_MINOR_WORDS;
    case 'mla':
      return MLA_MINOR_WORDS;
    case 'custom':
      return CUSTOM_MINOR_WORDS;
  }
}

/** APA additionally forces capitalize when word length ≥ 4. */
export function apaForcesCapital(wordLetters: string): boolean {
  return Array.from(wordLetters).length >= 4;
}
