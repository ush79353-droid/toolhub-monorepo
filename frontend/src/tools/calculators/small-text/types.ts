/**
 * Small Text Generator — small capitals + superscript + subscript.
 */

export const MODEL_NOTE =
  'Three Unicode styles from one input: small capitals, superscript, and subscript. Characters without a dedicated code point stay unchanged.';

export const DISCLAIMER =
  'Unicode coverage differs by style. These are character substitutions—not CSS font scaling or OpenType small caps—and rendering depends on the viewing font.';

export const GUIDANCE_NOTE =
  'Type or paste text. Small capitals, superscript, and subscript update as you type. Copy each style independently.';

export const COMPATIBILITY_NOTICE =
  'Please note that not all Unicode characters exist in sufficient or appropriate form. The tool may leave unsupported characters in their original form.';

export interface SmallTextInput {
  text: string;
}

export interface SmallTextResult {
  smallCaps: string;
  superscript: string;
  subscript: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type StFieldErrors = {
  form?: string;
};

export function createEmptyInput(): SmallTextInput {
  return { text: '' };
}

export function createBlankInput(): SmallTextInput {
  return createEmptyInput();
}
