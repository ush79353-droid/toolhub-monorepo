/**
 * Explicit Unicode Mathematical Alphanumeric / enclosed mappings.
 * Contiguous ranges use base offsets; Script/Fraktur/Double-Struck use exception maps.
 */

import type { BoldTextStyleId } from './types';

function cp(n: number): string {
  return String.fromCodePoint(n);
}

function rangeMap(
  fromCode: number,
  toCode: number,
  base: number
): Record<string, string> {
  const map: Record<string, string> = {};
  for (let i = 0; i <= toCode - fromCode; i++) {
    map[String.fromCharCode(fromCode + i)] = cp(base + i);
  }
  return map;
}

function digitMap(base: number): Record<string, string> {
  return rangeMap(0x30, 0x39, base);
}

function merge(
  ...parts: Record<string, string>[]
): Record<string, string> {
  return Object.assign({}, ...parts);
}

/** Italic serif: h is Planck constant ℏ */
const ITALIC_SERIF = merge(
  rangeMap(0x41, 0x5a, 0x1d434),
  rangeMap(0x61, 0x7a, 0x1d44e),
  { h: '\u210e' }
);
// Fix: rangeMap would set h to U+1D455 which is reserved; override after
ITALIC_SERIF.h = '\u210e';

const SCRIPT_EXCEPTIONS: Record<string, string> = {
  B: '\u212c',
  E: '\u2130',
  F: '\u2131',
  H: '\u210b',
  I: '\u2110',
  L: '\u2112',
  M: '\u2133',
  R: '\u211b',
  e: '\u212f',
  g: '\u210a',
  o: '\u2134',
};

function scriptMap(): Record<string, string> {
  const upper = rangeMap(0x41, 0x5a, 0x1d49c);
  const lower = rangeMap(0x61, 0x7a, 0x1d4b6);
  return merge(upper, lower, SCRIPT_EXCEPTIONS);
}

const FRAKTUR_EXCEPTIONS: Record<string, string> = {
  C: '\u212d',
  H: '\u210c',
  I: '\u2111',
  R: '\u211c',
  Z: '\u2128',
};

function frakturMap(): Record<string, string> {
  return merge(
    rangeMap(0x41, 0x5a, 0x1d504),
    rangeMap(0x61, 0x7a, 0x1d51e),
    FRAKTUR_EXCEPTIONS
  );
}

const DOUBLE_STRUCK_EXCEPTIONS: Record<string, string> = {
  C: '\u2102',
  H: '\u210d',
  N: '\u2115',
  P: '\u2119',
  Q: '\u211a',
  R: '\u211d',
  Z: '\u2124',
};

function doubleStruckMap(): Record<string, string> {
  return merge(
    rangeMap(0x41, 0x5a, 0x1d538),
    rangeMap(0x61, 0x7a, 0x1d552),
    digitMap(0x1d7d8),
    DOUBLE_STRUCK_EXCEPTIONS
  );
}

function circledMap(): Record<string, string> {
  const map = merge(
    rangeMap(0x41, 0x5a, 0x24b6),
    rangeMap(0x61, 0x7a, 0x24d0)
  );
  map['0'] = '\u24ea';
  for (let i = 1; i <= 9; i++) {
    map[String(i)] = cp(0x2460 + i - 1);
  }
  return map;
}

function squaredMap(): Record<string, string> {
  // Squared Latin capital letter A–Z
  return rangeMap(0x41, 0x5a, 0x1f130);
}

function circledNegativeMap(): Record<string, string> {
  // Negative circled Latin capital letter A–Z
  return rangeMap(0x41, 0x5a, 0x1f150);
}

const STYLE_MAPS: Record<BoldTextStyleId, Record<string, string>> = {
  'bold-serif': merge(
    rangeMap(0x41, 0x5a, 0x1d400),
    rangeMap(0x61, 0x7a, 0x1d41a),
    digitMap(0x1d7ce)
  ),
  'bold-sans': merge(
    rangeMap(0x41, 0x5a, 0x1d5d4),
    rangeMap(0x61, 0x7a, 0x1d5ee),
    digitMap(0x1d7ec)
  ),
  'italic-serif': ITALIC_SERIF,
  'bold-italic-serif': merge(
    rangeMap(0x41, 0x5a, 0x1d468),
    rangeMap(0x61, 0x7a, 0x1d482)
  ),
  'italic-sans': merge(
    rangeMap(0x41, 0x5a, 0x1d608),
    rangeMap(0x61, 0x7a, 0x1d622)
  ),
  'bold-italic-sans': merge(
    rangeMap(0x41, 0x5a, 0x1d63c),
    rangeMap(0x61, 0x7a, 0x1d656)
  ),
  script: scriptMap(),
  'bold-script': merge(
    rangeMap(0x41, 0x5a, 0x1d4d0),
    rangeMap(0x61, 0x7a, 0x1d4ea)
  ),
  fraktur: frakturMap(),
  'bold-fraktur': merge(
    rangeMap(0x41, 0x5a, 0x1d56c),
    rangeMap(0x61, 0x7a, 0x1d586)
  ),
  'double-struck': doubleStruckMap(),
  monospace: merge(
    rangeMap(0x41, 0x5a, 0x1d670),
    rangeMap(0x61, 0x7a, 0x1d68a),
    digitMap(0x1d7f6)
  ),
  circled: circledMap(),
  squared: squaredMap(),
  'circled-negative': circledNegativeMap(),
};

export function getStyleMap(id: BoldTextStyleId): Record<string, string> {
  return STYLE_MAPS[id];
}

/**
 * Transform one code point / BMP char using style map.
 * Multi-code-point graphemes (emoji ZWJ) are passed through unchanged by caller.
 */
export function mapCodePoint(
  char: string,
  styleId: BoldTextStyleId
): string {
  if (char.length === 0) return char;
  // Only map single BMP/latin letters/digits; leave others
  if ([...char].length !== 1) return char;
  const mapped = STYLE_MAPS[styleId][char];
  return mapped ?? char;
}
