/**
 * Unicode Mathematical Alphanumeric / decorative mappings for cursive-font tool.
 */

import type { CursiveStyleId } from './types';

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

/** Parenthesized small a–z; digits 1–9 as ⑴–⑼ */
function parenthesizedMap(): Record<string, string> {
  const map = rangeMap(0x61, 0x7a, 0x249c);
  for (let i = 1; i <= 9; i++) {
    map[String(i)] = cp(0x2474 + i - 1);
  }
  // Uppercase: fold to lowercase parenthesized where available
  for (let i = 0; i < 26; i++) {
    const upper = String.fromCharCode(0x41 + i);
    const lower = String.fromCharCode(0x61 + i);
    map[upper] = map[lower];
  }
  return map;
}

function fullwidthMap(): Record<string, string> {
  const map: Record<string, string> = {};
  for (let code = 0x21; code <= 0x7e; code++) {
    map[String.fromCharCode(code)] = cp(0xff00 + (code - 0x20));
  }
  map[' '] = '\u3000';
  return map;
}

/** Partial phonetic small capitals (unsupported letters preserved by caller). */
function smallCapsMap(): Record<string, string> {
  const pairs: [string, string][] = [
    ['a', 'ᴀ'],
    ['b', 'ʙ'],
    ['c', 'ᴄ'],
    ['d', 'ᴅ'],
    ['e', 'ᴇ'],
    ['f', 'ꜰ'],
    ['g', 'ɢ'],
    ['h', 'ʜ'],
    ['i', 'ɪ'],
    ['j', 'ᴊ'],
    ['k', 'ᴋ'],
    ['l', 'ʟ'],
    ['m', 'ᴍ'],
    ['n', 'ɴ'],
    ['o', 'ᴏ'],
    ['p', 'ᴘ'],
    ['r', 'ʀ'],
    ['s', 'ꜱ'],
    ['t', 'ᴛ'],
    ['u', 'ᴜ'],
    ['v', 'ᴠ'],
    ['w', 'ᴡ'],
    ['y', 'ʏ'],
    ['z', 'ᴢ'],
  ];
  const map: Record<string, string> = {};
  for (const [lo, sc] of pairs) {
    map[lo] = sc;
    map[lo.toUpperCase()] = sc;
  }
  return map;
}

function superscriptMap(): Record<string, string> {
  return {
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
    '6': '⁶',
    '7': '⁷',
    '8': '⁸',
    '9': '⁹',
    a: 'ᵃ',
    b: 'ᵇ',
    c: 'ᶜ',
    d: 'ᵈ',
    e: 'ᵉ',
    f: 'ᶠ',
    g: 'ᵍ',
    h: 'ʰ',
    i: 'ⁱ',
    j: 'ʲ',
    k: 'ᵏ',
    l: 'ˡ',
    m: 'ᵐ',
    n: 'ⁿ',
    o: 'ᵒ',
    p: 'ᵖ',
    r: 'ʳ',
    s: 'ˢ',
    t: 'ᵗ',
    u: 'ᵘ',
    v: 'ᵛ',
    w: 'ʷ',
    x: 'ˣ',
    y: 'ʸ',
    z: 'ᶻ',
    A: 'ᴬ',
    B: 'ᴮ',
    D: 'ᴰ',
    E: 'ᴱ',
    G: 'ᴳ',
    H: 'ᴴ',
    I: 'ᴵ',
    J: 'ᴶ',
    K: 'ᴷ',
    L: 'ᴸ',
    M: 'ᴹ',
    N: 'ᴺ',
    O: 'ᴼ',
    P: 'ᴾ',
    R: 'ᴿ',
    T: 'ᵀ',
    U: 'ᵁ',
    V: 'ⱽ',
    W: 'ᵂ',
  };
}

const STYLE_MAPS: Record<
  Exclude<CursiveStyleId, 'underline' | 'strikethrough'>,
  Record<string, string>
> = {
  'bold-script': merge(
    rangeMap(0x41, 0x5a, 0x1d4d0),
    rangeMap(0x61, 0x7a, 0x1d4ea)
  ),
  script: scriptMap(),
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
  'bold-serif': merge(
    rangeMap(0x41, 0x5a, 0x1d400),
    rangeMap(0x61, 0x7a, 0x1d41a),
    digitMap(0x1d7ce)
  ),
  'double-struck': doubleStruckMap(),
  fraktur: frakturMap(),
  'bold-fraktur': merge(
    rangeMap(0x41, 0x5a, 0x1d56c),
    rangeMap(0x61, 0x7a, 0x1d586)
  ),
  monospace: merge(
    rangeMap(0x41, 0x5a, 0x1d670),
    rangeMap(0x61, 0x7a, 0x1d68a),
    digitMap(0x1d7f6)
  ),
  sans: merge(
    rangeMap(0x41, 0x5a, 0x1d5a0),
    rangeMap(0x61, 0x7a, 0x1d5ba),
    digitMap(0x1d7e2)
  ),
  'bold-sans': merge(
    rangeMap(0x41, 0x5a, 0x1d5d4),
    rangeMap(0x61, 0x7a, 0x1d5ee),
    digitMap(0x1d7ec)
  ),
  fullwidth: fullwidthMap(),
  circled: circledMap(),
  parenthesized: parenthesizedMap(),
  'small-caps': smallCapsMap(),
  superscript: superscriptMap(),
};

const COMBINING: Partial<Record<CursiveStyleId, string>> = {
  underline: '\u0332',
  strikethrough: '\u0336',
};

export function mapCodePoint(
  char: string,
  styleId: CursiveStyleId
): string {
  if (char.length === 0) return char;
  if ([...char].length !== 1) return char;

  const mark = COMBINING[styleId];
  if (mark) {
    // Preserve newlines/tabs without marks; spaces get mark for visual line
    if (char === '\n' || char === '\r' || char === '\t') return char;
    return char + mark;
  }

  const mapped = STYLE_MAPS[styleId as keyof typeof STYLE_MAPS]?.[char];
  return mapped ?? char;
}
