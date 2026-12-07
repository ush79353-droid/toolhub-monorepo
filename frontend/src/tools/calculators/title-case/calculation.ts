/**
 * Title Case Converter — pure engine (no React / HTTP / Mongo).
 */

import { convertToSentenceCase as sentenceCaseEvery } from '@/tools/calculators/sentence-case/calculation';
import {
  apaForcesCapital,
  minorWordsForStyle,
  type TitleStyle,
} from './styles';
import {
  DISCLAIMER,
  MODEL_NOTE,
  caseTypeLabel,
  titleStyleLabel,
  type CaseType,
  type TitleCaseResult,
} from './types';

function isLetter(char: string): boolean {
  return /\p{L}/u.test(char);
}

function letterCore(word: string): string {
  return Array.from(word)
    .filter((c) => isLetter(c))
    .join('');
}

/** Capitalize first letter of a hyphen segment; lowercase the rest. */
function capitalizeSegment(segment: string): string {
  let out = '';
  let done = false;
  for (const char of Array.from(segment)) {
    if (isLetter(char)) {
      out += done ? char.toLowerCase() : char.toUpperCase();
      done = true;
    } else {
      out += char;
    }
  }
  return out;
}

function lowercaseSegment(segment: string): string {
  return Array.from(segment)
    .map((c) => (isLetter(c) ? c.toLowerCase() : c))
    .join('');
}

/**
 * Title-case one whitespace-delimited word (may contain hyphens / apostrophes).
 */
export function titleCaseWord(
  word: string,
  opts: {
    forceCapital: boolean;
    style: TitleStyle;
  }
): string {
  const parts = word.split('-');
  const styled = parts.map((part, partIndex) => {
    const core = letterCore(part).toLowerCase();
    if (!core) return part;

    let makeCapital = opts.forceCapital;

    if (!makeCapital) {
      const minor = minorWordsForStyle(opts.style);
      if (opts.style === 'apa') {
        // APA: capitalize words of four+ letters; else lowercase if minor.
        if (apaForcesCapital(core)) makeCapital = true;
        else makeCapital = !minor.has(core);
      } else if (minor.has(core)) {
        makeCapital = false;
      } else {
        makeCapital = true;
      }
    }

    // Hyphenated compounds: capitalize subsequent major segments.
    if (partIndex > 0 && opts.style !== 'custom') {
      if (opts.style === 'apa' && apaForcesCapital(core)) makeCapital = true;
      else if (!minorWordsForStyle(opts.style).has(core)) makeCapital = true;
    }

    return makeCapital ? capitalizeSegment(part) : lowercaseSegment(part);
  });

  return styled.join('-');
}

/**
 * True when the previous significant punctuation means the next word
 * starts a subtitle (colon / em dash / en dash).
 */
function startsAfterBreak(before: string): boolean {
  const trimmed = before.replace(/["'”’)\]\}»]*\s*$/u, '');
  if (!trimmed) return true;
  const last = trimmed[trimmed.length - 1]!;
  return last === ':' || last === '—' || last === '–' || last === '-';
}

export function convertToStyledTitleCase(
  input: string,
  style: TitleStyle
): string {
  if (input === '') return '';

  // Process line by line to preserve paragraphs.
  return input
    .split(/(\n)/)
    .map((chunk) => {
      if (chunk === '\n') return chunk;
      if (!chunk) return chunk;

      const words = chunk.match(/\S+/g) ?? [];
      if (words.length === 0) return chunk;

      let wordIndex = 0;
      let cursor = 0;

      return chunk.replace(/\S+/g, (word, offset) => {
        const index = wordIndex;
        wordIndex += 1;
        const before = chunk.slice(0, typeof offset === 'number' ? offset : cursor);
        cursor =
          (typeof offset === 'number' ? offset : cursor) + word.length;

        const isFirst = index === 0;
        const isLast = index === words.length - 1;
        const afterBreak = startsAfterBreak(before);

        const forceCapital = isFirst || isLast || afterBreak;
        return titleCaseWord(word, { forceCapital, style });
      });
    })
    .join('');
}

/** Capitalize the first letter of every whitespace word (and after hyphens). */
export function convertToCapitalizeEachWord(input: string): string {
  return input.replace(/\S+/gu, (word) => {
    let out = '';
    let capitalizeNext = true;
    for (const char of Array.from(word)) {
      if (isLetter(char)) {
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

export function convertToLowerCase(input: string): string {
  return input.toLowerCase();
}

export function convertToUpperCase(input: string): string {
  return input.toUpperCase();
}

export function convertToSentenceCase(input: string): string {
  return sentenceCaseEvery(input, true);
}

export function convertText(
  input: string,
  caseType: CaseType,
  titleStyle: TitleStyle
): string {
  switch (caseType) {
    case 'title':
      return convertToStyledTitleCase(input, titleStyle);
    case 'sentence':
      return convertToSentenceCase(input);
    case 'lower':
      return convertToLowerCase(input);
    case 'upper':
      return convertToUpperCase(input);
    case 'capitalize-each':
      return convertToCapitalizeEachWord(input);
  }
}

export function countWords(text: string): number {
  const m = text.match(/\S+/g);
  return m ? m.length : 0;
}

export function generateTitleCaseResult(
  text: string,
  caseType: CaseType,
  titleStyle: TitleStyle
): TitleCaseResult {
  const output = convertText(text, caseType, titleStyle);
  const ctl = caseTypeLabel(caseType);
  const tsl = titleStyleLabel(titleStyle);
  return {
    output,
    caseTypeLabel: ctl,
    titleStyleLabel: tsl,
    charCount: Array.from(text).length,
    wordCount: countWords(text),
    summaryText: [
      'Title Case Converter',
      `Case: ${ctl}`,
      caseType === 'title' ? `Style: ${tsl}` : null,
      '',
      output,
    ]
      .filter((line) => line != null)
      .join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: TitleCaseResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
