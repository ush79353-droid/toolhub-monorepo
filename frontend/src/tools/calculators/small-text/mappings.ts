/**
 * Verified Unicode mappings for small text styles.
 * Only code points that exist in Unicode — unsupported letters stay unchanged.
 * Small-caps rows mirror Small Caps Generator (keep in sync when that map changes).
 */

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

/** Digits & math symbols shared by superscript / article tables. */
export const SUPERSCRIPT_DIGITS: readonly {
  regular: string;
  mapped: string;
}[] = [
  { regular: '0', mapped: '⁰' },
  { regular: '1', mapped: '¹' },
  { regular: '2', mapped: '²' },
  { regular: '3', mapped: '³' },
  { regular: '4', mapped: '⁴' },
  { regular: '5', mapped: '⁵' },
  { regular: '6', mapped: '⁶' },
  { regular: '7', mapped: '⁷' },
  { regular: '8', mapped: '⁸' },
  { regular: '9', mapped: '⁹' },
  { regular: '+', mapped: '⁺' },
  { regular: '-', mapped: '⁻' },
  { regular: '=', mapped: '⁼' },
  { regular: '(', mapped: '⁽' },
  { regular: ')', mapped: '⁾' },
];

/** Capital Latin letters with Unicode modifier / phonetic superscripts. */
export const SUPERSCRIPT_CAPITALS: readonly {
  regular: string;
  mapped: string;
}[] = [
  { regular: 'A', mapped: 'ᴬ' },
  { regular: 'B', mapped: 'ᴮ' },
  { regular: 'D', mapped: 'ᴰ' },
  { regular: 'E', mapped: 'ᴱ' },
  { regular: 'G', mapped: 'ᴳ' },
  { regular: 'H', mapped: 'ᴴ' },
  { regular: 'I', mapped: 'ᴵ' },
  { regular: 'J', mapped: 'ᴶ' },
  { regular: 'K', mapped: 'ᴷ' },
  { regular: 'L', mapped: 'ᴸ' },
  { regular: 'M', mapped: 'ᴹ' },
  { regular: 'N', mapped: 'ᴺ' },
  { regular: 'O', mapped: 'ᴼ' },
  { regular: 'P', mapped: 'ᴾ' },
  { regular: 'R', mapped: 'ᴿ' },
  { regular: 'T', mapped: 'ᵀ' },
  { regular: 'U', mapped: 'ᵁ' },
  { regular: 'V', mapped: 'ⱽ' },
  { regular: 'W', mapped: 'ᵂ' },
];

/** Lowercase Latin letters with Unicode superscript / modifier forms. */
export const SUPERSCRIPT_SMALL: readonly {
  regular: string;
  mapped: string;
}[] = [
  { regular: 'a', mapped: 'ᵃ' },
  { regular: 'b', mapped: 'ᵇ' },
  { regular: 'c', mapped: 'ᶜ' },
  { regular: 'd', mapped: 'ᵈ' },
  { regular: 'e', mapped: 'ᵉ' },
  { regular: 'f', mapped: 'ᶠ' },
  { regular: 'g', mapped: 'ᵍ' },
  { regular: 'h', mapped: 'ʰ' },
  { regular: 'i', mapped: 'ⁱ' },
  { regular: 'j', mapped: 'ʲ' },
  { regular: 'k', mapped: 'ᵏ' },
  { regular: 'l', mapped: 'ˡ' },
  { regular: 'm', mapped: 'ᵐ' },
  { regular: 'n', mapped: 'ⁿ' },
  { regular: 'o', mapped: 'ᵒ' },
  { regular: 'p', mapped: 'ᵖ' },
  { regular: 'r', mapped: 'ʳ' },
  { regular: 's', mapped: 'ˢ' },
  { regular: 't', mapped: 'ᵗ' },
  { regular: 'u', mapped: 'ᵘ' },
  { regular: 'v', mapped: 'ᵛ' },
  { regular: 'w', mapped: 'ʷ' },
  { regular: 'x', mapped: 'ˣ' },
  { regular: 'y', mapped: 'ʸ' },
  { regular: 'z', mapped: 'ᶻ' },
];

export const SUBSCRIPT_DIGITS: readonly {
  regular: string;
  mapped: string;
}[] = [
  { regular: '0', mapped: '₀' },
  { regular: '1', mapped: '₁' },
  { regular: '2', mapped: '₂' },
  { regular: '3', mapped: '₃' },
  { regular: '4', mapped: '₄' },
  { regular: '5', mapped: '₅' },
  { regular: '6', mapped: '₆' },
  { regular: '7', mapped: '₇' },
  { regular: '8', mapped: '₈' },
  { regular: '9', mapped: '₉' },
  { regular: '+', mapped: '₊' },
  { regular: '-', mapped: '₋' },
  { regular: '=', mapped: '₌' },
  { regular: '(', mapped: '₍' },
  { regular: ')', mapped: '₎' },
];

/** Latin letters with Unicode subscript forms (mostly lowercase). */
export const SUBSCRIPT_LETTERS: readonly {
  regular: string;
  mapped: string;
}[] = [
  { regular: 'a', mapped: 'ₐ' },
  { regular: 'e', mapped: 'ₑ' },
  { regular: 'h', mapped: 'ₕ' },
  { regular: 'i', mapped: 'ᵢ' },
  { regular: 'j', mapped: 'ⱼ' },
  { regular: 'k', mapped: 'ₖ' },
  { regular: 'l', mapped: 'ₗ' },
  { regular: 'm', mapped: 'ₘ' },
  { regular: 'n', mapped: 'ₙ' },
  { regular: 'o', mapped: 'ₒ' },
  { regular: 'p', mapped: 'ₚ' },
  { regular: 'r', mapped: 'ᵣ' },
  { regular: 's', mapped: 'ₛ' },
  { regular: 't', mapped: 'ₜ' },
  { regular: 'u', mapped: 'ᵤ' },
  { regular: 'v', mapped: 'ᵥ' },
  { regular: 'x', mapped: 'ₓ' },
];

function toMap(
  rows: readonly { regular: string; mapped: string }[]
): Readonly<Record<string, string>> {
  return Object.fromEntries(rows.map((r) => [r.regular, r.mapped]));
}

export const SMALL_CAPS_MAP: Readonly<Record<string, string>> = Object.fromEntries(
  SMALL_CAPS_ALPHABET.map((r) => [r.regular, r.smallCaps])
);

export const SUPERSCRIPT_MAP: Readonly<Record<string, string>> = {
  ...toMap(SUPERSCRIPT_DIGITS),
  ...toMap(SUPERSCRIPT_CAPITALS),
  ...toMap(SUPERSCRIPT_SMALL),
};

export const SUBSCRIPT_MAP: Readonly<Record<string, string>> = {
  ...toMap(SUBSCRIPT_DIGITS),
  ...toMap(SUBSCRIPT_LETTERS),
};
