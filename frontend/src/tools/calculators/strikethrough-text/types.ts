/**
 * Strikethrough Text Generator — Unicode combining overlays + visual censor.
 */

export const LONG_STROKE = '\u0336'; // COMBINING LONG STROKE OVERLAY
export const SHORT_STROKE = '\u0335'; // COMBINING SHORT STROKE OVERLAY
export const LONG_SOLIDUS = '\u0338'; // COMBINING LONG SOLIDUS OVERLAY

export const MODEL_NOTE =
  'Standard strikethrough uses Unicode U+0336 (combining long stroke). Censored output is a visual mask only—not secure redaction. Rendering varies by font and app.';

export const DISCLAIMER =
  'Copied strikethrough text embeds combining marks in the characters themselves. Visual masking does not securely remove sensitive information.';

export const GUIDANCE_NOTE =
  'Type or paste text. Strikethrough and censored outputs update as you type. Copy each style independently.';

export const COMPATIBILITY_NOTICE =
  'Please note that combining strikethrough marks may render differently across fonts and platforms. Unsupported or complex emoji sequences are preserved without an overlay when needed.';

export interface StrikethroughInput {
  text: string;
}

export interface StrikethroughResult {
  strikethrough: string;
  shortStroke: string;
  solidus: string;
  censored: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type SkFieldErrors = {
  form?: string;
};

export function createEmptyInput(): StrikethroughInput {
  return { text: '' };
}

export function createBlankInput(): StrikethroughInput {
  return createEmptyInput();
}
