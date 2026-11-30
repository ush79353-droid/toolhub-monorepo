import { calculateGlitchText, segmentGraphemes } from './calculation';
import {
  MAX_INPUT_GRAPHEMES,
  type GlitchTextFieldErrors,
  type GlitchTextInput,
  type GlitchTextResult,
} from './types';

export function evaluateGlitchText(input: GlitchTextInput): {
  errors: GlitchTextFieldErrors;
  result: GlitchTextResult | null;
} {
  const errors: GlitchTextFieldErrors = {};
  const graphemes = segmentGraphemes(input.text);

  if (graphemes.length > MAX_INPUT_GRAPHEMES) {
    errors.text = `Text exceeds the ${MAX_INPUT_GRAPHEMES.toLocaleString()} grapheme limit. Shorten the input — nothing was truncated automatically.`;
    return { errors, result: null };
  }

  if (input.text === '') {
    return { errors, result: null };
  }

  const intensity = Number.isFinite(input.intensity)
    ? Math.min(100, Math.max(0, input.intensity))
    : 0;

  const result = calculateGlitchText(input.text, {
    intensity,
    above: input.above,
    middle: input.middle,
    below: input.below,
    style: input.style,
    preserveSpaces: input.preserveSpaces,
    decoratePunctuation: input.decoratePunctuation,
    preserveLineBreaks: input.preserveLineBreaks,
    seed: input.seed,
  });

  return { errors, result };
}
