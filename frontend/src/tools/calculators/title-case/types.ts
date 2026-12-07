/**
 * Title Case Converter — style-guide title case plus simple case modes.
 */

import type { TitleStyle } from './styles';
import { TITLE_STYLE_OPTIONS } from './styles';

export type { TitleStyle };
export { TITLE_STYLE_OPTIONS };

export type CaseType =
  | 'title'
  | 'sentence'
  | 'lower'
  | 'upper'
  | 'capitalize-each';

export const CASE_TYPE_OPTIONS: readonly {
  value: CaseType;
  label: string;
}[] = [
  { value: 'title', label: 'Title case' },
  { value: 'sentence', label: 'Sentence case' },
  { value: 'lower', label: 'Lower case' },
  { value: 'upper', label: 'UPPER CASE' },
  { value: 'capitalize-each', label: 'Capitalize Each Word' },
];

export const MODEL_NOTE =
  'Title case applies approximate AP / APA / Chicago / MLA / custom minor-word rules. Official style manuals have more exceptions (trademarks, particles, house preferences). Always proofread before publishing.';

export const DISCLAIMER =
  'Deterministic English-oriented transforms—not a full editorial style guide. Acronyms and proper nouns are not detected automatically.';

export const GUIDANCE_NOTE =
  'Type or paste text. Choose a title style when using Title case; other case types ignore the style dropdown. Output updates as you type.';

export interface TitleCaseInput {
  text: string;
  titleStyle: TitleStyle;
  caseType: CaseType;
}

export interface TitleCaseResult {
  output: string;
  caseTypeLabel: string;
  titleStyleLabel: string;
  charCount: number;
  wordCount: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type TcFieldErrors = {
  form?: string;
};

export function createEmptyInput(): TitleCaseInput {
  return {
    text: '',
    titleStyle: 'ap',
    caseType: 'title',
  };
}

export function createBlankInput(): TitleCaseInput {
  return createEmptyInput();
}

export function caseTypeLabel(type: CaseType): string {
  return CASE_TYPE_OPTIONS.find((o) => o.value === type)?.label ?? type;
}

export function titleStyleLabel(style: TitleStyle): string {
  return TITLE_STYLE_OPTIONS.find((o) => o.value === style)?.label ?? style;
}
