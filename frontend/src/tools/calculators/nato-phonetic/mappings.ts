/**
 * Official NATO / ICAO spelling alphabet + digit pronunciations.
 * Output uses Alfa / Juliett; aliases accepted on input.
 */

export const NATO_LETTER_WORDS = [
  'Alfa',
  'Bravo',
  'Charlie',
  'Delta',
  'Echo',
  'Foxtrot',
  'Golf',
  'Hotel',
  'India',
  'Juliett',
  'Kilo',
  'Lima',
  'Mike',
  'November',
  'Oscar',
  'Papa',
  'Quebec',
  'Romeo',
  'Sierra',
  'Tango',
  'Uniform',
  'Victor',
  'Whiskey',
  'X-ray',
  'Yankee',
  'Zulu',
] as const;

export const LETTER_TO_NATO: Record<string, string> = Object.fromEntries(
  NATO_LETTER_WORDS.map((word, i) => [
    String.fromCharCode(65 + i),
    word,
  ])
);

/** Canonical digit → aviation pronunciation (ICAO-style transcriptions). */
export const DIGIT_AVIATION: Record<string, string> = {
  '0': 'Zero',
  '1': 'Wun',
  '2': 'Too',
  '3': 'Tree',
  '4': 'Fower',
  '5': 'Fife',
  '6': 'Six',
  '7': 'Seven',
  '8': 'Ait',
  '9': 'Niner',
};

export const DIGIT_ORDINARY: Record<string, string> = {
  '0': 'Zero',
  '1': 'One',
  '2': 'Two',
  '3': 'Three',
  '4': 'Four',
  '5': 'Five',
  '6': 'Six',
  '7': 'Seven',
  '8': 'Eight',
  '9': 'Nine',
};

/** Input aliases → canonical NATO word (lowercase keys). */
export const NATO_ALIASES: Record<string, string> = {
  alpha: 'Alfa',
  alfa: 'Alfa',
  juliet: 'Juliett',
  juliett: 'Juliett',
  xray: 'X-ray',
  'x-ray': 'X-ray',
};

export const SUPPORTED_PUNCTUATION = new Set([
  '.',
  ',',
  '?',
  '!',
  '-',
  "'",
  ':',
  ';',
]);

export function normalizeTokenKey(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, '');
}

export function buildNatoLookup(
  digitStyle: 'aviation' | 'ordinary'
): Map<string, string> {
  const map = new Map<string, string>();
  for (const word of NATO_LETTER_WORDS) {
    map.set(normalizeTokenKey(word), word);
  }
  for (const [alias, canon] of Object.entries(NATO_ALIASES)) {
    map.set(normalizeTokenKey(alias), canon);
  }
  const digits =
    digitStyle === 'aviation' ? DIGIT_AVIATION : DIGIT_ORDINARY;
  for (const [digit, word] of Object.entries(digits)) {
    map.set(normalizeTokenKey(word), digit);
  }
  // Cross-accept both digit styles on reverse so mixed input still works
  for (const [digit, word] of Object.entries(DIGIT_AVIATION)) {
    map.set(normalizeTokenKey(word), digit);
  }
  for (const [digit, word] of Object.entries(DIGIT_ORDINARY)) {
    map.set(normalizeTokenKey(word), digit);
  }
  return map;
}

export function getNatoAlphabet(): readonly {
  letter: string;
  word: string;
}[] {
  return NATO_LETTER_WORDS.map((word, i) => ({
    letter: String.fromCharCode(65 + i),
    word,
  }));
}

export function getDigitPronunciations(): {
  aviation: readonly { digit: string; word: string }[];
  ordinary: readonly { digit: string; word: string }[];
} {
  return {
    aviation: Object.entries(DIGIT_AVIATION).map(([digit, word]) => ({
      digit,
      word,
    })),
    ordinary: Object.entries(DIGIT_ORDINARY).map(([digit, word]) => ({
      digit,
      word,
    })),
  };
}
