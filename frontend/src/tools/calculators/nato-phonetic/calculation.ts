/**
 * Pure NATO phonetic translation engine.
 */

import {
  DIGIT_AVIATION,
  DIGIT_ORDINARY,
  LETTER_TO_NATO,
  SUPPORTED_PUNCTUATION,
  buildNatoLookup,
  normalizeTokenKey,
} from './mappings';
import {
  MODEL_NOTE,
  type DigitStyle,
  type NatoPhoneticResult,
  type NatoPhoneticStats,
  type OutputCase,
  type PunctuationMode,
  type TranslationDirection,
  type UnknownTokenMode,
  type WordSeparator,
} from './types';

export function wordSeparatorToken(sep: WordSeparator): string {
  switch (sep) {
    case 'slash':
      return '/';
    case 'newline':
      return '\n';
    case 'double-space':
      return '  ';
    default:
      return '/';
  }
}

export function formatNatoWord(word: string, outputCase: OutputCase): string {
  if (outputCase === 'upper') return word.toUpperCase();
  if (outputCase === 'lower') return word.toLowerCase();
  // title: keep canonical casing (X-ray special)
  if (word === 'X-ray') return outputCase === 'title' ? 'X-ray' : word;
  return word;
}

function emptyStats(): NatoPhoneticStats {
  return {
    inputCharacters: 0,
    lettersConverted: 0,
    digitsConverted: 0,
    originalWordCount: 0,
    natoCodeWords: 0,
    unsupportedCharacters: 0,
    recognizedTokens: 0,
    unknownTokenCount: 0,
    outputCharacters: 0,
  };
}

export function translateTextToNato(
  input: string,
  opts: {
    digitStyle: DigitStyle;
    wordSeparator: WordSeparator;
    punctuationMode: PunctuationMode;
    outputCase: OutputCase;
  }
): NatoPhoneticResult {
  const warnings: string[] = [];
  const stats = emptyStats();
  stats.inputCharacters = [...input].length;

  if (input.trim() === '') {
    return {
      output: '',
      success: true,
      recognizedTokens: 0,
      unknownTokens: [],
      warnings: [],
      stats,
      modelNote: MODEL_NOTE,
    };
  }

  const digitMap =
    opts.digitStyle === 'aviation' ? DIGIT_AVIATION : DIGIT_ORDINARY;
  const wordSep = wordSeparatorToken(opts.wordSeparator);
  const paragraphs = input.replace(/\r\n/g, '\n').split('\n');
  const outParagraphs: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/[ \t]+/).filter((w) => w.length > 0);
    stats.originalWordCount += words.length;
    const convertedWords: string[] = [];

    for (const word of words) {
      const codes: string[] = [];
      for (const ch of Array.from(word)) {
        const upper = ch.toUpperCase();
        if (/^[A-Z]$/.test(upper)) {
          const nato = LETTER_TO_NATO[upper];
          codes.push(formatNatoWord(nato, opts.outputCase));
          stats.lettersConverted += 1;
          stats.natoCodeWords += 1;
        } else if (/^[0-9]$/.test(ch)) {
          const spoken = digitMap[ch];
          codes.push(formatNatoWord(spoken, opts.outputCase));
          stats.digitsConverted += 1;
          stats.natoCodeWords += 1;
        } else if (SUPPORTED_PUNCTUATION.has(ch)) {
          if (opts.punctuationMode === 'ignore') {
            // skip
          } else {
            // Bracket annotation so punctuation is not a NATO word
            codes.push(`[${ch}]`);
            if (opts.punctuationMode === 'warn') {
              warnings.push(`Punctuation preserved as [${ch}].`);
            }
          }
        } else if (/\s/.test(ch)) {
          // shouldn't appear inside split word
        } else {
          stats.unsupportedCharacters += 1;
          warnings.push(`Unsupported character preserved: ${ch}`);
          codes.push(ch);
        }
      }
      if (codes.length > 0) convertedWords.push(codes.join(' '));
    }

    outParagraphs.push(convertedWords.join(` ${wordSep} `));
  }

  const output = outParagraphs.join('\n');
  stats.outputCharacters = [...output].length;
  stats.recognizedTokens = stats.natoCodeWords;

  return {
    output,
    success: true,
    recognizedTokens: stats.natoCodeWords,
    unknownTokens: [],
    warnings: [...new Set(warnings)],
    stats,
    modelNote: MODEL_NOTE,
  };
}

export function translateNatoToText(
  input: string,
  opts: {
    digitStyle: DigitStyle;
    wordSeparator: WordSeparator;
    unknownTokenMode: UnknownTokenMode;
    outputCase: OutputCase;
  }
): NatoPhoneticResult {
  const warnings: string[] = [];
  const unknownTokens: string[] = [];
  const stats = emptyStats();
  stats.inputCharacters = [...input].length;

  if (input.trim() === '') {
    return {
      output: '',
      success: true,
      recognizedTokens: 0,
      unknownTokens: [],
      warnings: [],
      stats,
      modelNote: MODEL_NOTE,
    };
  }

  const lookup = buildNatoLookup(opts.digitStyle);
  const wordSep = wordSeparatorToken(opts.wordSeparator);
  const paragraphs = input.replace(/\r\n/g, '\n').split('\n');
  const outParagraphs: string[] = [];
  let success = true;

  for (const para of paragraphs) {
    // Split on configured word separator, then tokenize spaces
    let chunks: string[];
    if (opts.wordSeparator === 'slash') {
      chunks = para.split(/\s*\/\s*/);
    } else if (opts.wordSeparator === 'double-space') {
      chunks = para.split(/ {2,}/);
    } else {
      // newline separator already handled by paragraph split; within line use /
      // fallback: treat whole line as one word group if no slash
      chunks = para.includes('/') ? para.split(/\s*\/\s*/) : [para];
    }

    const reconstructedWords: string[] = [];

    for (const chunk of chunks) {
      const rawTokens = chunk.trim().split(/\s+/).filter(Boolean);
      let word = '';
      for (const token of rawTokens) {
        // Punctuation annotation [.]
        const punct = /^\[(.)\]$/.exec(token);
        if (punct) {
          word += punct[1];
          stats.recognizedTokens += 1;
          continue;
        }

        const key = normalizeTokenKey(token);
        // X-ray may be split poorly; also accept X ray as two tokens? keep single token
        const mapped = lookup.get(key);
        if (mapped) {
          // mapped is either letter word or digit string
          if (/^[0-9]$/.test(mapped)) {
            word += mapped;
            stats.digitsConverted += 1;
          } else if (LETTER_TO_NATO[mapped] || Object.values(LETTER_TO_NATO).includes(mapped)) {
            // mapped is canonical word — find letter
            const letter = Object.entries(LETTER_TO_NATO).find(
              ([, w]) => w === mapped
            )?.[0];
            if (letter) {
              word +=
                opts.outputCase === 'lower'
                  ? letter.toLowerCase()
                  : letter;
              stats.lettersConverted += 1;
            }
          } else {
            // digit word resolved to digit already above; letter via includes
            const letter = Object.entries(LETTER_TO_NATO).find(
              ([, w]) => normalizeTokenKey(w) === key
            )?.[0];
            if (letter) {
              word +=
                opts.outputCase === 'lower'
                  ? letter.toLowerCase()
                  : letter;
              stats.lettersConverted += 1;
            } else {
              word += mapped;
            }
          }
          stats.recognizedTokens += 1;
          stats.natoCodeWords += 1;
        } else {
          unknownTokens.push(token);
          stats.unknownTokenCount += 1;
          if (opts.unknownTokenMode === 'strict') {
            success = false;
            warnings.push(`Unknown NATO token: ${token}`);
          } else {
            word += `{${token}}`;
            warnings.push(`Unknown token kept as {${token}}: ${token}`);
          }
        }
      }
      if (word.length > 0 || rawTokens.length > 0) {
        reconstructedWords.push(word);
      }
    }

    stats.originalWordCount += reconstructedWords.length;
    outParagraphs.push(reconstructedWords.join(' '));
  }

  const output = outParagraphs.join('\n');
  stats.outputCharacters = [...output].length;

  if (!success && opts.unknownTokenMode === 'strict') {
    return {
      output: '',
      success: false,
      recognizedTokens: stats.recognizedTokens,
      unknownTokens: [...new Set(unknownTokens)],
      warnings: [...new Set(warnings)],
      stats,
      modelNote: MODEL_NOTE,
    };
  }

  return {
    output,
    success: true,
    recognizedTokens: stats.recognizedTokens,
    unknownTokens: [...new Set(unknownTokens)],
    warnings: [...new Set(warnings)],
    stats,
    modelNote: MODEL_NOTE,
  };
}

export function translateNato(args: {
  text: string;
  direction: TranslationDirection;
  digitStyle: DigitStyle;
  wordSeparator: WordSeparator;
  punctuationMode: PunctuationMode;
  unknownTokenMode: UnknownTokenMode;
  outputCase: OutputCase;
}): NatoPhoneticResult {
  if (args.direction === 'text-to-nato') {
    return translateTextToNato(args.text, {
      digitStyle: args.digitStyle,
      wordSeparator: args.wordSeparator,
      punctuationMode: args.punctuationMode,
      outputCase: args.outputCase,
    });
  }
  return translateNatoToText(args.text, {
    digitStyle: args.digitStyle,
    wordSeparator: args.wordSeparator,
    unknownTokenMode: args.unknownTokenMode,
    outputCase: args.outputCase,
  });
}

export function formatResultSummary(
  result: NatoPhoneticResult,
  direction: TranslationDirection,
  original: string,
  pageUrl: string
): string {
  return [
    'NATO Phonetic Alphabet Translator',
    'Omega Calculators',
    '',
    `Direction: ${direction}`,
    `Input: ${original}`,
    `Output: ${result.output}`,
    result.warnings.length
      ? `Warnings: ${result.warnings.join('; ')}`
      : '',
    '',
    result.modelNote,
    '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
