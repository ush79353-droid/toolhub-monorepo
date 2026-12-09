import { buildFcpResult, parsePositiveInt } from './calculation';
import {
  MAX_STAGES,
  MIN_STAGES,
  createBlankInput,
  createDefaultInput,
  makeStage,
  type FcpFieldErrors,
  type FcpInput,
  type FcpResult,
} from './types';

export function evaluateFcp(input: FcpInput): {
  errors: FcpFieldErrors;
  result: FcpResult | null;
  incomplete: boolean;
} {
  const stages = input.stages;
  if (stages.length < MIN_STAGES) {
    return {
      errors: { form: 'Add at least one stage.' },
      result: null,
      incomplete: false,
    };
  }
  if (stages.length > MAX_STAGES) {
    return {
      errors: { form: `At most ${MAX_STAGES} stages are supported.` },
      result: null,
      incomplete: false,
    };
  }

  const anyEmpty = stages.some((s) => !s.choices.trim());
  if (anyEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  const stageErrors: Record<string, string> = {};
  const values: number[] = [];

  for (const stage of stages) {
    const parsed = parsePositiveInt(stage.choices);
    if (!parsed.ok) {
      stageErrors[stage.id] =
        parsed.reason === 'zero'
          ? 'Enter a positive whole number (not zero).'
          : parsed.reason === 'negative'
            ? 'Negative values are not allowed.'
            : parsed.reason === 'decimal'
              ? 'Use a whole number (no decimals).'
              : parsed.reason === 'too_large'
                ? 'Number is too large for a single stage.'
                : 'Please enter a positive whole number.';
      continue;
    }
    values.push(parsed.value);
  }

  if (Object.keys(stageErrors).length) {
    return {
      errors: { stages: stageErrors },
      result: null,
      incomplete: false,
    };
  }

  return {
    errors: {},
    result: buildFcpResult(values),
    incomplete: false,
  };
}

export function addStage(input: FcpInput): FcpInput {
  if (input.stages.length >= MAX_STAGES) return input;
  return { stages: [...input.stages, makeStage()] };
}

export function removeStage(input: FcpInput, id: string): FcpInput {
  if (input.stages.length <= MIN_STAGES) return input;
  return { stages: input.stages.filter((s) => s.id !== id) };
}

export function updateStage(
  input: FcpInput,
  id: string,
  choices: string,
): FcpInput {
  return {
    stages: input.stages.map((s) =>
      s.id === id ? { ...s, choices } : s,
    ),
  };
}

export function resetFcpCalculator(): FcpInput {
  return createDefaultInput();
}

export function clearFcpCalculator(): FcpInput {
  return createBlankInput();
}
