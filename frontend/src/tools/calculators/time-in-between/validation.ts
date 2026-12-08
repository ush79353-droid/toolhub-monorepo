import {
  calculateClockDuration,
  calculateElapsedDuration,
  clockPartsFromForm,
  durationPartsFromForm,
} from './calculation';
import {
  createBlankClockInput,
  createBlankDurationInput,
  createDefaultClockInput,
  createDefaultDurationInput,
  type ClockFieldErrors,
  type ClockFormInput,
  type ClockResult,
  type DurationFieldErrors,
  type DurationFormInput,
  type DurationResult,
} from './types';

export function evaluateElapsed(input: DurationFormInput): {
  errors: DurationFieldErrors;
  result: DurationResult | null;
} {
  try {
    const { start, end } = durationPartsFromForm(input);
    if (start.minutes > 59 || end.minutes > 59) {
      return {
        errors: { form: 'Minutes must be between 0 and 59.' },
        result: null,
      };
    }
    if (start.seconds > 59 || end.seconds > 59) {
      return {
        errors: { form: 'Seconds must be between 0 and 59.' },
        result: null,
      };
    }
    return { errors: {}, result: calculateElapsedDuration(start, end) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate.',
      },
      result: null,
    };
  }
}

export function evaluateClock(input: ClockFormInput): {
  errors: ClockFieldErrors;
  result: ClockResult | null;
} {
  try {
    const { start, end } = clockPartsFromForm(input);
    if (
      start.minutes > 59 ||
      end.minutes > 59 ||
      start.seconds > 59 ||
      end.seconds > 59
    ) {
      return {
        errors: { form: 'Minutes and seconds must be between 0 and 59.' },
        result: null,
      };
    }
    return {
      errors: {},
      result: calculateClockDuration(start, end, input.format),
    };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate.',
      },
      result: null,
    };
  }
}

export function resetElapsed(): DurationFormInput {
  return createDefaultDurationInput();
}

export function clearElapsed(): DurationFormInput {
  return createBlankDurationInput();
}

export function resetClock(): ClockFormInput {
  return createDefaultClockInput();
}

export function clearClock(): ClockFormInput {
  return createBlankClockInput();
}
