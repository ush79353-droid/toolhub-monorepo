/**
 * Sentence Case Converter — first-letter vs every-sentence modes.
 * Always transform from the original input (never re-transform prior output).
 */

export const MODEL_NOTE =
  'Sentence case follows common English capitalization: the first letter of the text (or of each sentence when enabled) is uppercased and remaining letters are lowercased. Proper nouns, brands, and acronyms are not detected automatically.';

export const DISCLAIMER =
  'Deterministic English-oriented rules—not a full style guide. Abbreviations such as Mr., Dr., and e.g. are handled conservatively; context-sensitive capitalization still needs a human edit.';

export const GUIDANCE_NOTE =
  'Type or paste text. Output updates as you type. Default capitalizes only the first letter of the whole text; check “Choose a different case type” to capitalize every sentence.';

export interface SentenceCaseInput {
  text: string;
  /** When true: capitalize the first letter of every detected sentence. */
  capitalizeEverySentence: boolean;
}

export interface SentenceCaseResult {
  output: string;
  modeLabel: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ScFieldErrors = {
  form?: string;
};

export function createEmptyInput(): SentenceCaseInput {
  return {
    text: '',
    capitalizeEverySentence: false,
  };
}

export function createBlankInput(): SentenceCaseInput {
  return createEmptyInput();
}

export function modeLabel(capitalizeEverySentence: boolean): string {
  return capitalizeEverySentence
    ? 'Every sentence capitalized'
    : 'Sentence case (first letter)';
}
