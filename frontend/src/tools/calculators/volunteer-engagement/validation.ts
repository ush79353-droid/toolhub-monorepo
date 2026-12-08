import {
  buildVolunteerEngagementResult,
  missingRequiredQuestions,
} from './calculation';
import type {
  ActivityId,
  ChannelId,
  InterestId,
} from './config';
import {
  createBlankInput,
  createDefaultInput,
  type VolunteerEngagementFieldErrors,
  type VolunteerEngagementInput,
  type VolunteerEngagementResult,
} from './types';

export function validateVolunteerAnswers(
  input: VolunteerEngagementInput,
): VolunteerEngagementFieldErrors {
  const errors: VolunteerEngagementFieldErrors = {};
  const missing = missingRequiredQuestions(input);

  if (missing.length > 0) {
    errors.form = `Please complete: ${missing.join(', ')}.`;
  }

  if (
    input.actionInterests.includes('other') &&
    !input.otherActionInterest.trim()
  ) {
    // Optional soft hint — Other text is encouraged but not required for score
    // per brief "allow the user to describe it" (not must). Leave as optional.
  }

  return errors;
}

export function evaluateVolunteerEngagement(input: VolunteerEngagementInput): {
  errors: VolunteerEngagementFieldErrors;
  result: VolunteerEngagementResult | null;
  incomplete: boolean;
  missing: string[];
} {
  const missing = missingRequiredQuestions(input);
  const errors = validateVolunteerAnswers(input);

  if (missing.length > 0) {
    return {
      errors,
      result: null,
      incomplete: true,
      missing,
    };
  }

  const result = buildVolunteerEngagementResult(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate engagement score.' },
      result: null,
      incomplete: false,
      missing: [],
    };
  }

  return { errors: {}, result, incomplete: false, missing: [] };
}

export function applyVolunteerEdit(
  prev: VolunteerEngagementInput,
  patch: Partial<VolunteerEngagementInput>,
): VolunteerEngagementInput {
  return { ...prev, ...patch };
}

export function toggleActivity(
  prev: VolunteerEngagementInput,
  id: ActivityId,
): VolunteerEngagementInput {
  const set = new Set(prev.participationActivities);
  if (set.has(id)) set.delete(id);
  else set.add(id);
  return { ...prev, participationActivities: [...set] };
}

export function toggleChannel(
  prev: VolunteerEngagementInput,
  id: ChannelId,
): VolunteerEngagementInput {
  const set = new Set(prev.communicationChannels);
  if (set.has(id)) set.delete(id);
  else set.add(id);
  return { ...prev, communicationChannels: [...set] };
}

export function toggleInterest(
  prev: VolunteerEngagementInput,
  id: InterestId,
): VolunteerEngagementInput {
  const set = new Set(prev.actionInterests);
  if (set.has(id)) set.delete(id);
  else set.add(id);
  const next = [...set] as InterestId[];
  const otherActionInterest = next.includes('other')
    ? prev.otherActionInterest
    : '';
  return { ...prev, actionInterests: next, otherActionInterest };
}

export function resetVolunteerCalculator(): VolunteerEngagementInput {
  return createDefaultInput();
}

export function clearVolunteerCalculator(): VolunteerEngagementInput {
  return createBlankInput();
}
