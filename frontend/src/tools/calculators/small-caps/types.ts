/**
 * Small Caps Generator — Unicode small-capital Latin mapping.
 * Always transform from the original input (never re-transform prior output).
 */

export const MODEL_NOTE =
  'Maps basic Latin letters (A–Z / a–z) to Unicode small capitals. Digits, punctuation, emoji, and other scripts are left unchanged. Rendering depends on the viewing font.';

export const DISCLAIMER =
  'Unicode small capitals are not the same as OpenType “true” small caps in a designed font. Some characters (notably x) have no dedicated small-capital code point and stay as lowercase Latin.';

export const GUIDANCE_NOTE =
  'Type or paste text. Output updates as you type with Unicode small capital letters for A–Z.';

/** Ordered a–z mapping used by the engine and the article table. */
export const SMALL_CAPS_ALPHABET: readonly {
  regular: string;
  smallCaps: string;
}[] = [
  { regular: 'a', smallCaps: 'ᴀ' },
  { regular: 'b', smallCaps: 'ʙ' },
  { regular: 'c', smallCaps: 'ᴄ' },
  { regular: 'd', smallCaps: 'ᴅ' },
  { regular: 'e', smallCaps: 'ᴇ' },
  { regular: 'f', smallCaps: 'ꜰ' },
  { regular: 'g', smallCaps: 'ɢ' },
  { regular: 'h', smallCaps: 'ʜ' },
  { regular: 'i', smallCaps: 'ɪ' },
  { regular: 'j', smallCaps: 'ᴊ' },
  { regular: 'k', smallCaps: 'ᴋ' },
  { regular: 'l', smallCaps: 'ʟ' },
  { regular: 'm', smallCaps: 'ᴍ' },
  { regular: 'n', smallCaps: 'ɴ' },
  { regular: 'o', smallCaps: 'ᴏ' },
  { regular: 'p', smallCaps: 'ᴘ' },
  { regular: 'q', smallCaps: 'ǫ' },
  { regular: 'r', smallCaps: 'ʀ' },
  { regular: 's', smallCaps: 'ꜱ' },
  { regular: 't', smallCaps: 'ᴛ' },
  { regular: 'u', smallCaps: 'ᴜ' },
  { regular: 'v', smallCaps: 'ᴠ' },
  { regular: 'w', smallCaps: 'ᴡ' },
  { regular: 'x', smallCaps: 'x' },
  { regular: 'y', smallCaps: 'ʏ' },
  { regular: 'z', smallCaps: 'ᴢ' },
];

export interface SmallCapsInput {
  text: string;
}

export interface SmallCapsResult {
  output: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type SmcFieldErrors = {
  form?: string;
};

export function createEmptyInput(): SmallCapsInput {
  return { text: '' };
}

export function createBlankInput(): SmallCapsInput {
  return createEmptyInput();
}
