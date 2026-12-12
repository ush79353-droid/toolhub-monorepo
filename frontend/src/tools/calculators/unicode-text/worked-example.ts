/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Unicode style transforms for “unicode”',
  inputs: {
    text: 'unicode',
  },
  outputs: {
    circled: 'ⓤⓝⓘⓒⓞⓓⓔ',
    negativeCircled: '🅤🅝🅘🅒🅞🅓🅔',
    squared: '🅄🄽🄸🄲🄾🄳🄴',
    negativeSquared: '🆄🅽🅸🅲🅾🅳🅴',
    inverted: 'nuᴉɔopǝ',
    invertedReversed: 'ǝpoɔᴉun',
    monospaced: '𝚞𝚗𝚒𝚌𝚘𝚍𝚎',
  },
  prose:
    'The word “unicode” becomes circled “ⓤⓝⓘⓒⓞⓓⓔ” and monospaced “𝚞𝚗𝚒𝚌𝚘𝚍𝚎”.',
} as const;