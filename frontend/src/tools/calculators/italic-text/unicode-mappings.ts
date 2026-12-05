/**
 * Explicit Unicode Mathematical Alphanumeric italic / script mappings.
 */

import type { ItalicStyleId } from './types';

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

function merge(
  ...parts: Record<string, string>[]
): Record<string, string> {
  return Object.assign({}, ...parts);
}

/** Italic serif: lowercase h uses Planck constant ℎ (U+210E); U+1D455 is reserved. */
const ITALIC_SERIF = merge(
  rangeMap(0x41, 0x5a, 0x1d434),
  rangeMap(0x61, 0x7a, 0x1d44e)
);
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
  return merge(
    rangeMap(0x41, 0x5a, 0x1d49c),
    rangeMap(0x61, 0x7a, 0x1d4b6),
    SCRIPT_EXCEPTIONS
  );
}

const STYLE_MAPS: Record<ItalicStyleId, Record<string, string>> = {
  'serif-italic': ITALIC_SERIF,
  'serif-bold-italic': merge(
    rangeMap(0x41, 0x5a, 0x1d468),
    rangeMap(0x61, 0x7a, 0x1d482)
  ),
  'sans-serif-italic': merge(
    rangeMap(0x41, 0x5a, 0x1d608),
    rangeMap(0x61, 0x7a, 0x1d622)
  ),
  'sans-serif-bold-italic': merge(
    rangeMap(0x41, 0x5a, 0x1d63c),
    rangeMap(0x61, 0x7a, 0x1d656)
  ),
  script: scriptMap(),
  'bold-script': merge(
    rangeMap(0x41, 0x5a, 0x1d4d0),
    rangeMap(0x61, 0x7a, 0x1d4ea)
  ),
};

export function getStyleMap(id: ItalicStyleId): Record<string, string> {
  return STYLE_MAPS[id];
}

export function mapCodePoint(char: string, styleId: ItalicStyleId): string {
  if (char.length === 0) return char;
  if ([...char].length !== 1) return char;
  return STYLE_MAPS[styleId][char] ?? char;
}
