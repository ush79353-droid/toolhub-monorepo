/**
 * Coronavirus Protection — Swiss Cheese Model (educational).
 *
 * Qualitative layers-of-protection explainer after Ian M. Mackay’s COVID
 * Swiss-cheese framing (Reason’s layered defenses). Screenshot-first:
 * no numerical infection probability.
 *
 * Defaults match the reference: all No, distance < 6 ft → no reduction.
 */

import type {
  CoronavirusSwissCheeseInput,
  CoronavirusSwissCheeseResult,
} from './types';

export const SOURCE_NOTE =
  'Educational Swiss-cheese layers model (Ian M. Mackay / Reason-style layered defenses). Qualitative only — not an infection-probability calculator.';

export const DISCLAIMER =
  'Educational illustration of complementary protections. Not a clinical risk score, exposure assessment, or medical advice.';

const LAYER_ORDER = [
  'Physical distance',
  'My mask',
  'My hand hygiene',
  'My eye protection',
  'Their mask',
  'Their hand hygiene',
] as const;

export function calculateCoronavirusSwissCheese(
  input: CoronavirusSwissCheeseInput,
): CoronavirusSwissCheeseResult {
  const flags: Record<(typeof LAYER_ORDER)[number], boolean> = {
    'Physical distance': input.distance === 'over6ft',
    'My mask': input.meMask === 'yes',
    'My hand hygiene': input.meHands === 'yes',
    'My eye protection': input.meEyes === 'yes',
    'Their mask': input.otherMask === 'yes',
    'Their hand hygiene': input.otherHands === 'yes',
  };

  const activeLayers = LAYER_ORDER.filter((l) => flags[l]);
  const inactiveLayers = LAYER_ORDER.filter((l) => !flags[l]);
  const n = activeLayers.length;

  let headline: string;
  if (n === 0) {
    headline = 'Your risk of getting infected is not reduced in any way. ❌';
  } else if (n === LAYER_ORDER.length) {
    headline =
      'Many complementary layers are active. Residual risk remains, but holes are less likely to line up. ✅';
  } else if (n <= 2) {
    headline =
      'A few protection layers are active. Adding more complementary slices further reduces aligned gaps.';
  } else {
    headline =
      'Several protection layers are stacked. Keep combining measures — no single slice is perfect.';
  }

  const tips: string[] = [];
  if (input.meMask === 'no' || input.otherMask === 'no') {
    tips.push(
      'Masks are essential accessories nowadays. Wear a mask that covers your mouth and nose and fits your face.',
    );
  }
  if (input.meHands === 'no' || input.otherHands === 'no') {
    tips.push(
      'Keep better hand hygiene: wash hands regularly and properly or use sanitizer, and encourage others to do the same.',
    );
  }
  if (input.meEyes === 'no') {
    tips.push(
      'To upgrade protection further, consider eye protection equipment.',
    );
  }
  if (input.distance === 'under6ft') {
    tips.push('Try to maintain a proper distance (about 6 ft / 1.8 m) to stay safer.');
  }
  if (tips.length === 0) {
    tips.push(
      'We have to fight the pandemic together. Protect yourself, and let others know what they can do.',
    );
  }

  return {
    headline,
    tips,
    activeLayers: [...activeLayers],
    inactiveLayers: [...inactiveLayers],
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
