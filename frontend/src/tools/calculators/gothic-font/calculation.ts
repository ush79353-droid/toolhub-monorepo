/**
 * Gothic Font Generator — Mathematical Fraktur Unicode maps (explicit code points).
 * Always transform from the original input; never re-encode prior output.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  styleLabel,
  type GothicFontResult,
  type GothicStyle,
} from './types';

/**
 * Regular Mathematical Fraktur — uppercase uses Letterlike Symbols where the
 * Mathematical Alphanumeric Symbols block has gaps (C, H, I, R, Z).
 */
const FRAKTUR_UPPER: Readonly<Record<string, string>> = {
  A: '\uD835\uDD04', // 𝔄 U+1D504
  B: '\uD835\uDD05', // 𝔅
  C: '\u212D', // ℭ
  D: '\uD835\uDD07', // 𝔇
  E: '\uD835\uDD08', // 𝔈
  F: '\uD835\uDD09', // 𝔉
  G: '\uD835\uDD0A', // 𝔊
  H: '\u210C', // ℌ
  I: '\u2111', // ℑ
  J: '\uD835\uDD0D', // 𝔍
  K: '\uD835\uDD0E', // 𝔎
  L: '\uD835\uDD0F', // 𝔏
  M: '\uD835\uDD10', // 𝔐
  N: '\uD835\uDD11', // 𝔑
  O: '\uD835\uDD12', // 𝔒
  P: '\uD835\uDD13', // 𝔓
  Q: '\uD835\uDD14', // 𝔔
  R: '\u211C', // ℜ
  S: '\uD835\uDD16', // 𝔖
  T: '\uD835\uDD17', // 𝔗
  U: '\uD835\uDD18', // 𝔘
  V: '\uD835\uDD19', // 𝔙
  W: '\uD835\uDD1A', // 𝔚
  X: '\uD835\uDD1B', // 𝔛
  Y: '\uD835\uDD1C', // 𝔜
  Z: '\u2128', // ℨ
};

/** Regular Mathematical Fraktur lowercase a–z (U+1D51E–U+1D537). */
const FRAKTUR_LOWER: Readonly<Record<string, string>> = {
  a: '\uD835\uDD1E', // 𝔞
  b: '\uD835\uDD1F',
  c: '\uD835\uDD20',
  d: '\uD835\uDD21',
  e: '\uD835\uDD22',
  f: '\uD835\uDD23',
  g: '\uD835\uDD24',
  h: '\uD835\uDD25',
  i: '\uD835\uDD26',
  j: '\uD835\uDD27',
  k: '\uD835\uDD28',
  l: '\uD835\uDD29',
  m: '\uD835\uDD2A',
  n: '\uD835\uDD2B',
  o: '\uD835\uDD2C',
  p: '\uD835\uDD2D',
  q: '\uD835\uDD2E',
  r: '\uD835\uDD2F',
  s: '\uD835\uDD30',
  t: '\uD835\uDD31',
  u: '\uD835\uDD32',
  v: '\uD835\uDD33',
  w: '\uD835\uDD34',
  x: '\uD835\uDD35',
  y: '\uD835\uDD36',
  z: '\uD835\uDD37',
};

/** Bold Mathematical Fraktur A–Z (U+1D56C–U+1D585) — continuous. */
const BOLD_FRAKTUR_UPPER: Readonly<Record<string, string>> = {
  A: '\uD835\uDD6C', // 𝕬
  B: '\uD835\uDD6D',
  C: '\uD835\uDD6E',
  D: '\uD835\uDD6F',
  E: '\uD835\uDD70',
  F: '\uD835\uDD71',
  G: '\uD835\uDD72',
  H: '\uD835\uDD73',
  I: '\uD835\uDD74',
  J: '\uD835\uDD75',
  K: '\uD835\uDD76',
  L: '\uD835\uDD77',
  M: '\uD835\uDD78',
  N: '\uD835\uDD79',
  O: '\uD835\uDD7A',
  P: '\uD835\uDD7B',
  Q: '\uD835\uDD7C',
  R: '\uD835\uDD7D',
  S: '\uD835\uDD7E',
  T: '\uD835\uDD7F',
  U: '\uD835\uDD80',
  V: '\uD835\uDD81',
  W: '\uD835\uDD82',
  X: '\uD835\uDD83',
  Y: '\uD835\uDD84',
  Z: '\uD835\uDD85',
};

/** Bold Mathematical Fraktur a–z (U+1D586–U+1D59F). */
const BOLD_FRAKTUR_LOWER: Readonly<Record<string, string>> = {
  a: '\uD835\uDD86', // 𝖆
  b: '\uD835\uDD87',
  c: '\uD835\uDD88',
  d: '\uD835\uDD89',
  e: '\uD835\uDD8A',
  f: '\uD835\uDD8B',
  g: '\uD835\uDD8C',
  h: '\uD835\uDD8D',
  i: '\uD835\uDD8E',
  j: '\uD835\uDD8F',
  k: '\uD835\uDD90',
  l: '\uD835\uDD91',
  m: '\uD835\uDD92',
  n: '\uD835\uDD93',
  o: '\uD835\uDD94',
  p: '\uD835\uDD95',
  q: '\uD835\uDD96',
  r: '\uD835\uDD97',
  s: '\uD835\uDD98',
  t: '\uD835\uDD99',
  u: '\uD835\uDD9A',
  v: '\uD835\uDD9B',
  w: '\uD835\uDD9C',
  x: '\uD835\uDD9D',
  y: '\uD835\uDD9E',
  z: '\uD835\uDD9F',
};

export function getGothicCharacterMap(
  bold: boolean
): Readonly<Record<string, string>> {
  return bold
    ? { ...BOLD_FRAKTUR_UPPER, ...BOLD_FRAKTUR_LOWER }
    : { ...FRAKTUR_UPPER, ...FRAKTUR_LOWER };
}

/**
 * Map Latin A–Z / a–z via explicit Fraktur tables.
 * Iterate by Unicode code point (Array.from) so emoji / astral chars stay intact.
 */
export function convertToGothicUnicode(
  input: string,
  bold: boolean
): string {
  const map = getGothicCharacterMap(bold);
  let out = '';
  for (const ch of Array.from(input)) {
    out += map[ch] ?? ch;
  }
  return out;
}

export function convertToGothic(input: string): string {
  return convertToGothicUnicode(input, false);
}

export function convertToGothicBold(input: string): string {
  return convertToGothicUnicode(input, true);
}

/** Old English–inspired alias — same Fraktur Unicode set. */
export function convertToOldEnglish(
  input: string,
  bold: boolean
): string {
  return convertToGothicUnicode(input, bold);
}

export function generateGothicFontResult(opts: {
  text: string;
  bold: boolean;
  style: GothicStyle;
}): GothicFontResult {
  const output = convertToGothicUnicode(opts.text, opts.bold);
  const label = styleLabel(opts.style, opts.bold);
  return {
    style: opts.style,
    styleLabel: label,
    bold: opts.bold,
    output,
    summaryText: [
      'Gothic Font Generator',
      `Style: ${label}`,
      `Input: ${opts.text}`,
      `Output: ${output}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: GothicFontResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
