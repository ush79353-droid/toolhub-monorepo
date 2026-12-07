/**
 * Superscript Generator — Unicode superscript + complementary subscript section.
 */

export const MODEL_NOTE =
  'Uses verified Unicode superscript and subscript code points. Characters without a dedicated form stay unchanged. Rendering depends on the viewing font.';

export const DISCLAIMER =
  'Unicode super/subscript is not the same as word-processor baseline formatting. Copied output embeds special characters—not CSS.';

export const GUIDANCE_NOTE =
  'Enter your text to convert to superscript! Expand the Subscript generator for lowered characters. Each section has its own input and copy control.';

export const COMPATIBILITY_NOTICE =
  'Please note that not all Unicode characters exist in superscript or subscript. The non-existent characters are left in normal form.';

export interface SuperscriptGeneratorInput {
  superscriptText: string;
  subscriptText: string;
  subscriptOpen: boolean;
}

export interface SuperscriptGeneratorResult {
  superscript: string;
  subscript: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type SupFieldErrors = {
  form?: string;
};

export function createEmptyInput(): SuperscriptGeneratorInput {
  return {
    superscriptText: '',
    subscriptText: '',
    subscriptOpen: false,
  };
}

export function createBlankInput(): SuperscriptGeneratorInput {
  return createEmptyInput();
}
