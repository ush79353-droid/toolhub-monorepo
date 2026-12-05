/**
 * Capital Case Converter — Capital/Title Case plus optional alternate case styles.
 * Always transform from the original input (never re-transform prior output).
 */

export const MODEL_NOTE =
  'Capital Case capitalizes the first letter of every whitespace-separated word (and after hyphens). Alternate styles (camel, snake, kebab, etc.) are applied from the original input only.';

export const DISCLAIMER =
  'Simple deterministic transforms—not full APA/Chicago title-case style guides. Identifier styles (camel/snake/kebab) drop separators between word tokens.';

export const GUIDANCE_NOTE =
  'Type or paste text. Output updates as you type. Default is Capital Case; check “Choose a different case type” for other styles.';

export type CaseStyle =
  | 'capital'
  | 'sentence'
  | 'upper'
  | 'lower'
  | 'camel'
  | 'pascal'
  | 'snake'
  | 'kebab'
  | 'constant'
  | 'alternating';

export const CASE_STYLE_OPTIONS: readonly {
  value: CaseStyle;
  label: string;
}[] = [
  { value: 'capital', label: 'Capital Case (Title Case)' },
  { value: 'sentence', label: 'Sentence case' },
  { value: 'upper', label: 'UPPERCASE' },
  { value: 'lower', label: 'lowercase' },
  { value: 'camel', label: 'camelCase' },
  { value: 'pascal', label: 'PascalCase' },
  { value: 'snake', label: 'snake_case' },
  { value: 'kebab', label: 'kebab-case' },
  { value: 'constant', label: 'CONSTANT_CASE' },
  { value: 'alternating', label: 'aLtErNaTiNg cAsE' },
];

export interface CapitalCaseInput {
  text: string;
  chooseDifferent: boolean;
  caseStyle: CaseStyle;
}

export interface CapitalCaseResult {
  style: CaseStyle;
  styleLabel: string;
  output: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type CcFieldErrors = {
  form?: string;
};

export function createEmptyInput(): CapitalCaseInput {
  return {
    text: '',
    chooseDifferent: false,
    caseStyle: 'capital',
  };
}

export function createBlankInput(): CapitalCaseInput {
  return createEmptyInput();
}

export function effectiveCaseStyle(input: CapitalCaseInput): CaseStyle {
  return input.chooseDifferent ? input.caseStyle : 'capital';
}

export function caseStyleLabel(style: CaseStyle): string {
  return (
    CASE_STYLE_OPTIONS.find((o) => o.value === style)?.label ?? style
  );
}
