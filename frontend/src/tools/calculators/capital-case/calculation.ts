/**
 * Capital Case Converter — pure engine (no React / HTTP / Mongo).
 * Always transform from the original input string.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  caseStyleLabel,
  type CapitalCaseResult,
  type CaseStyle,
} from './types';

/** Word tokens for identifier-style cases (letters + numbers). */
export function extractWordTokens(input: string): string[] {
  return input.match(/[\p{L}\p{N}]+/gu) ?? [];
}

/**
 * Capital Case / simple Title Case: first letter of each whitespace word,
 * plus the letter after each hyphen. Remaining letters lowercased.
 * Apostrophes do not start a new capital (it's → It's).
 */
export function convertToCapitalCase(input: string): string {
  return convertToTitleCase(input);
}

export function convertToTitleCase(input: string): string {
  return input.replace(/[^\s]+/gu, (word) => {
    let out = '';
    let capitalizeNext = true;
    for (const char of Array.from(word)) {
      if (/\p{L}/u.test(char)) {
        out += capitalizeNext ? char.toUpperCase() : char.toLowerCase();
        capitalizeNext = false;
      } else {
        out += char;
        if (char === '-') capitalizeNext = true;
      }
    }
    return out;
  });
}

/** Capitalize the first letter of each sentence after . ! ? */
export function convertToSentenceCase(input: string): string {
  const lower = input.toLowerCase();
  let capitalizeNext = true;
  let out = '';
  for (const char of lower) {
    if (capitalizeNext && /\p{L}/u.test(char)) {
      out += char.toUpperCase();
      capitalizeNext = false;
      continue;
    }
    out += char;
    if (/[.!?]/u.test(char)) capitalizeNext = true;
  }
  return out;
}

export function convertToUpperCase(input: string): string {
  return input.toUpperCase();
}

export function convertToLowerCase(input: string): string {
  return input.toLowerCase();
}

function capitalizeToken(token: string): string {
  const chars = Array.from(token.toLowerCase());
  if (chars.length === 0) return token;
  const [first, ...rest] = chars;
  return first.toUpperCase() + rest.join('');
}

export function convertToCamelCase(input: string): string {
  const tokens = extractWordTokens(input);
  if (tokens.length === 0) return '';
  return tokens
    .map((t, i) =>
      i === 0 ? t.toLowerCase() : capitalizeToken(t)
    )
    .join('');
}

export function convertToPascalCase(input: string): string {
  const tokens = extractWordTokens(input);
  if (tokens.length === 0) return '';
  return tokens.map(capitalizeToken).join('');
}

export function convertToSnakeCase(input: string): string {
  const tokens = extractWordTokens(input);
  if (tokens.length === 0) return '';
  return tokens.map((t) => t.toLowerCase()).join('_');
}

export function convertToKebabCase(input: string): string {
  const tokens = extractWordTokens(input);
  if (tokens.length === 0) return '';
  return tokens.map((t) => t.toLowerCase()).join('-');
}

export function convertToConstantCase(input: string): string {
  const tokens = extractWordTokens(input);
  if (tokens.length === 0) return '';
  return tokens.map((t) => t.toUpperCase()).join('_');
}

/**
 * Alternating case per word: start lowercase, then upper, lower…
 * Spaces and punctuation preserved; letter counter resets each whitespace word.
 */
export function convertToAlternatingCase(input: string): string {
  return input.replace(/[^\s]+/gu, (word) => {
    let letterIndex = 0;
    let out = '';
    for (const char of Array.from(word)) {
      if (/\p{L}/u.test(char)) {
        out +=
          letterIndex % 2 === 0
            ? char.toLowerCase()
            : char.toUpperCase();
        letterIndex += 1;
      } else {
        out += char;
      }
    }
    return out;
  });
}

export function convertCase(input: string, style: CaseStyle): string {
  switch (style) {
    case 'capital':
      return convertToCapitalCase(input);
    case 'sentence':
      return convertToSentenceCase(input);
    case 'upper':
      return convertToUpperCase(input);
    case 'lower':
      return convertToLowerCase(input);
    case 'camel':
      return convertToCamelCase(input);
    case 'pascal':
      return convertToPascalCase(input);
    case 'snake':
      return convertToSnakeCase(input);
    case 'kebab':
      return convertToKebabCase(input);
    case 'constant':
      return convertToConstantCase(input);
    case 'alternating':
      return convertToAlternatingCase(input);
  }
}

export function generateCapitalCaseResult(
  text: string,
  style: CaseStyle
): CapitalCaseResult {
  const output = convertCase(text, style);
  const label = caseStyleLabel(style);
  return {
    style,
    styleLabel: label,
    output,
    summaryText: [
      'Capital Case Converter',
      `Style: ${label}`,
      '',
      output,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: CapitalCaseResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
