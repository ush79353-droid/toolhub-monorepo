/**
 * Subscript Generator — Unicode subscript + complementary superscript section.
 */

export const MODEL_NOTE =
  'Uses verified Unicode subscript and superscript code points. Characters without a dedicated form stay unchanged. Rendering depends on the viewing font.';

export const DISCLAIMER =
  'Unicode sub/superscript is not the same as word-processor baseline formatting. Copied output embeds special characters—not CSS.';

export const GUIDANCE_NOTE =
  'Enter text to convert to subscript. Expand the Superscript generator for raised characters. Each section has its own input and copy control.';

export const COMPATIBILITY_NOTICE =
  'Please note that not all characters exist in Unicode subscript or superscript. The non-existent characters are left in normal form.';

export interface SubscriptGeneratorInput {
  subscriptText: string;
  superscriptText: string;
  superscriptOpen: boolean;
}

export interface SubscriptGeneratorResult {
  subscript: string;
  superscript: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type SubFieldErrors = {
  form?: string;
};

export function createEmptyInput(): SubscriptGeneratorInput {
  return {
    subscriptText: '',
    superscriptText: '',
    superscriptOpen: false,
  };
}

export function createBlankInput(): SubscriptGeneratorInput {
  return createEmptyInput();
}
