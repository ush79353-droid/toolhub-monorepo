/**
 * Volunteer Engagement Profile — pure scoring engine.
 */

import {
  ACTIVITY_COUNT,
  ACTIVITY_OPTIONS,
  CHANNEL_COUNT,
  CHANNEL_OPTIONS,
  DISCLAIMER,
  DURATION_OPTIONS,
  INTEREST_OPTIONS,
  INTEREST_SCORE_DENOMINATOR,
  MODEL_NOTE,
  PROFILE_THRESHOLDS,
  SCORING_VERSION,
  WEEKLY_HOURS_OPTIONS,
  WEIGHTS,
  type ActivityId,
  type ChannelId,
  type DurationId,
  type InterestId,
  type ProfileId,
  type WeeklyHoursId,
} from './config';
import type {
  CategoryBreakdown,
  VolunteerEngagementInput,
  VolunteerEngagementResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, SCORING_VERSION, WEIGHTS };

export function calculateExperienceScore(
  duration: DurationId | '',
): number | null {
  if (!duration) return null;
  const opt = DURATION_OPTIONS.find((o) => o.id === duration);
  return opt ? opt.score : null;
}

export function calculateParticipationScore(
  activities: readonly ActivityId[],
): number {
  const unique = new Set(activities);
  const count = [...unique].filter((id) =>
    ACTIVITY_OPTIONS.some((o) => o.id === id),
  ).length;
  return (count / ACTIVITY_COUNT) * 100;
}

export function calculateWeeklyHoursScore(
  hours: WeeklyHoursId | '',
): number | null {
  if (!hours) return null;
  const opt = WEEKLY_HOURS_OPTIONS.find((o) => o.id === hours);
  return opt ? opt.score : null;
}

export function calculateCommunicationScore(
  channels: readonly ChannelId[],
): number {
  const unique = new Set(channels);
  const count = [...unique].filter((id) =>
    CHANNEL_OPTIONS.some((o) => o.id === id),
  ).length;
  return (count / CHANNEL_COUNT) * 100;
}

export function calculateActionInterestScore(
  interests: readonly InterestId[],
): number {
  const unique = new Set(interests);
  const countable = INTEREST_OPTIONS.filter(
    (o) => o.countsTowardScore && unique.has(o.id),
  ).length;
  return (countable / INTEREST_SCORE_DENOMINATOR) * 100;
}

export function calculateVolunteerEngagementScore(args: {
  experience: number;
  activities: number;
  weeklyHours: number;
  communication: number;
  interests: number;
}): number {
  const raw =
    args.experience * WEIGHTS.experience +
    args.activities * WEIGHTS.activities +
    args.weeklyHours * WEIGHTS.weeklyHours +
    args.communication * WEIGHTS.communication +
    args.interests * WEIGHTS.interests;
  const clamped = Math.min(100, Math.max(0, raw));
  return Math.round(clamped);
}

export function classifyVolunteerProfile(score: number): ProfileId {
  const s = Math.min(100, Math.max(0, Math.round(score)));
  for (const row of PROFILE_THRESHOLDS) {
    if (s >= row.min && s <= row.max) return row.id;
  }
  return 'emerging';
}

export function getVolunteerProfileDescription(profileId: ProfileId): {
  title: string;
  description: string;
} {
  const row = PROFILE_THRESHOLDS.find((p) => p.id === profileId);
  return {
    title: row?.title ?? 'Emerging Volunteer',
    description: row?.description ?? '',
  };
}

export function getVolunteerScoreBreakdown(
  categories: CategoryBreakdown,
): string {
  return [
    `Experience: ${Math.round(categories.experience)}`,
    `Activities: ${Math.round(categories.activities)}`,
    `Weekly hours: ${Math.round(categories.weeklyHours)}`,
    `Communication: ${Math.round(categories.communication)}`,
    `Interests: ${Math.round(categories.interests)}`,
  ].join('\n');
}

export function buildVolunteerEngagementResult(
  input: VolunteerEngagementInput,
): VolunteerEngagementResult | null {
  const experience = calculateExperienceScore(input.volunteeringDuration);
  const weeklyHours = calculateWeeklyHoursScore(input.weeklyHours);
  if (experience == null || weeklyHours == null) return null;
  if (input.participationActivities.length === 0) return null;
  if (input.communicationChannels.length === 0) return null;
  if (input.actionInterests.length === 0) return null;

  const activities = calculateParticipationScore(input.participationActivities);
  const communication = calculateCommunicationScore(
    input.communicationChannels,
  );
  const interests = calculateActionInterestScore(input.actionInterests);

  const categories: CategoryBreakdown = {
    experience,
    activities,
    weeklyHours,
    communication,
    interests,
  };

  const score = calculateVolunteerEngagementScore(categories);
  const profileId = classifyVolunteerProfile(score);
  const { title, description } = getVolunteerProfileDescription(profileId);

  const durationLabel =
    DURATION_OPTIONS.find((o) => o.id === input.volunteeringDuration)?.label ??
    '';
  const weeklyHoursLabel =
    WEEKLY_HOURS_OPTIONS.find((o) => o.id === input.weeklyHours)?.label ?? '';

  const countableInterests = INTEREST_OPTIONS.filter(
    (o) =>
      o.countsTowardScore && input.actionInterests.includes(o.id),
  ).length;

  const breakdownText = [
    `Engagement score = ${score}/100`,
    `Profile = ${title}`,
    getVolunteerScoreBreakdown(categories),
    `Weights: exp ${WEIGHTS.experience * 100}% · act ${WEIGHTS.activities * 100}% · hours ${WEIGHTS.weeklyHours * 100}% · comm ${WEIGHTS.communication * 100}% · int ${WEIGHTS.interests * 100}%`,
    `Version = ${SCORING_VERSION}`,
  ].join('\n');

  return {
    score,
    profileId,
    profileTitle: title,
    profileDescription: description,
    categories,
    activityCount: input.participationActivities.length,
    channelCount: input.communicationChannels.length,
    interestCount: countableInterests,
    durationLabel,
    weeklyHoursLabel,
    summaryText: `Volunteer engagement ${score}/100 — ${title}`,
    breakdownText,
    explanation: `Weighted score from experience (${experience}), activities (${Math.round(activities)}), hours (${weeklyHours}), communication (${Math.round(communication)}), and interests (${Math.round(interests)}).`,
  };
}

export function formatResultSummary(
  result: VolunteerEngagementResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    result.profileDescription,
    result.breakdownText,
    pageUrl,
  ].join('\n');
}

export function shareVolunteerProfile(
  result: VolunteerEngagementResult,
  pageUrl: string,
): string {
  return formatResultSummary(result, pageUrl);
}

export function missingRequiredQuestions(
  input: VolunteerEngagementInput,
): string[] {
  const missing: string[] = [];
  if (!input.volunteeringDuration) missing.push('volunteering experience');
  if (input.participationActivities.length === 0) {
    missing.push('participation activities');
  }
  if (!input.weeklyHours) missing.push('weekly hours');
  if (input.communicationChannels.length === 0) {
    missing.push('communication channels');
  }
  if (input.actionInterests.length === 0) {
    missing.push('action interests');
  }
  return missing;
}
