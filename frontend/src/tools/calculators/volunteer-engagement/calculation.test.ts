/**
 * Volunteer Engagement Profile fixtures.
 * Run: npx tsx src/tools/calculators/volunteer-engagement/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildVolunteerEngagementResult,
  calculateActionInterestScore,
  calculateCommunicationScore,
  calculateExperienceScore,
  calculateParticipationScore,
  calculateVolunteerEngagementScore,
  calculateWeeklyHoursScore,
  classifyVolunteerProfile,
  formatResultSummary,
  missingRequiredQuestions,
} from './calculation';
import type {
  ActivityId,
  ChannelId,
  InterestId,
  VolunteerEngagementInput,
} from './types';
import { createBlankInput } from './types';
import {
  clearVolunteerCalculator,
  evaluateVolunteerEngagement,
  resetVolunteerCalculator,
  toggleActivity,
  toggleInterest,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function baseComplete(
  overrides: Partial<VolunteerEngagementInput> = {},
): VolunteerEngagementInput {
  return {
    volunteeringDuration: '3-5',
    participationActivities: ['digital', 'online-meetings', 'content'],
    weeklyHours: '4-6h',
    communicationChannels: ['email', 'whatsapp'],
    actionInterests: ['education', 'communications'],
    otherActionInterest: '',
    ...overrides,
  };
}

// TEST 1 — empty questionnaire
{
  const empty = evaluateVolunteerEngagement(createBlankInput());
  assert.equal(empty.result, null);
  assert.equal(empty.incomplete, true);
  assert.ok(empty.missing.length >= 5);
  assert.equal(missingRequiredQuestions(createBlankInput()).length, 5);
}

// TEST 2 — Emerging Volunteer (low scores)
{
  const input = baseComplete({
    volunteeringDuration: 'lt1',
    participationActivities: ['digital'],
    weeklyHours: 'lt1h',
    communicationChannels: ['email'],
    actionInterests: ['education'],
  });
  // exp 10, act 10, hours 10, comm ~14.29, int 10
  // = 10*0.2 + 10*0.25 + 10*0.25 + 14.29*0.1 + 10*0.2 ≈ 10.43 → 10
  const result = buildVolunteerEngagementResult(input);
  assert.ok(result);
  assert.ok(result!.score <= 25);
  assert.equal(result!.profileId, 'emerging');
  assert.equal(result!.profileTitle, 'Emerging Volunteer');
}

// TEST 3 — Active Volunteer (mid-low)
{
  const input = baseComplete({
    volunteeringDuration: '1-2',
    participationActivities: ['digital', 'online-meetings', 'admin'],
    weeklyHours: '1-3h',
    communicationChannels: ['email', 'whatsapp'],
    actionInterests: ['education', 'communications'],
  });
  // 30*0.2 + 30*0.25 + 30*0.25 + ~28.57*0.1 + 20*0.2 = 6+7.5+7.5+2.86+4 ≈ 27.86 → 28
  const result = buildVolunteerEngagementResult(input);
  assert.ok(result);
  assert.ok(result!.score >= 26 && result!.score <= 50);
  assert.equal(result!.profileId, 'active');
}

// TEST 4 — Engaged Volunteer
{
  const input = baseComplete({
    volunteeringDuration: '6-10',
    participationActivities: [
      'digital',
      'online-meetings',
      'online-events',
      'in-person-events',
      'admin',
      'content',
    ],
    weeklyHours: '7-10h',
    communicationChannels: ['email', 'whatsapp', 'instagram', 'website'],
    actionInterests: [
      'education',
      'communications',
      'plant-based',
      'public-policy',
      'rescue',
    ],
  });
  // 75*0.2 + 60*0.25 + 80*0.25 + ~57.14*0.1 + 50*0.2 = 15+15+20+5.71+10 ≈ 65.71 → 66
  const result = buildVolunteerEngagementResult(input);
  assert.ok(result);
  assert.ok(result!.score >= 51 && result!.score <= 75);
  assert.equal(result!.profileId, 'engaged');
}

// TEST 5 — Volunteer Ambassador
{
  const input = baseComplete({
    volunteeringDuration: 'gt10',
    participationActivities: ACTIVITY_ALL(),
    weeklyHours: 'gt10h',
    communicationChannels: CHANNEL_ALL(),
    actionInterests: INTEREST_SCORED_ALL(),
  });
  // 100*0.2 + 100*0.25 + 100*0.25 + 100*0.1 + 100*0.2 = 100
  const result = buildVolunteerEngagementResult(input);
  assert.ok(result);
  assert.equal(result!.score, 100);
  assert.equal(result!.profileId, 'ambassador');
  assert.equal(result!.profileTitle, 'Volunteer Ambassador');
}

function ACTIVITY_ALL() {
  return [
    'digital',
    'online-meetings',
    'online-events',
    'in-person-events',
    'admin',
    'content',
    'communication-support',
    'organize',
    'invite',
    'awareness',
  ] as ActivityId[];
}

function CHANNEL_ALL() {
  return [
    'whatsapp',
    'email',
    'instagram',
    'facebook',
    'linkedin',
    'website',
    'online-meetings-ch',
  ] as ChannelId[];
}

function INTEREST_SCORED_ALL() {
  return [
    'plant-based',
    'public-policy',
    'rescue',
    'protection',
    'legal',
    'communications',
    'education',
    'other-org-events',
    'in-person-activism',
    'welfare-commitments',
  ] as InterestId[];
}

// TEST 6 — multiple participation toggle
{
  let input = createBlankInput();
  input = toggleActivity(input, 'digital');
  input = toggleActivity(input, 'admin');
  assert.equal(input.participationActivities.length, 2);
  input = toggleActivity(input, 'digital');
  assert.equal(input.participationActivities.length, 1);
  assert.ok(input.participationActivities.includes('admin'));
}

// TEST 7 — weekly hours scores
{
  assert.equal(calculateWeeklyHoursScore('lt1h'), 10);
  assert.equal(calculateWeeklyHoursScore('1-3h'), 30);
  assert.equal(calculateWeeklyHoursScore('4-6h'), 55);
  assert.equal(calculateWeeklyHoursScore('7-10h'), 80);
  assert.equal(calculateWeeklyHoursScore('gt10h'), 100);
  assert.equal(calculateWeeklyHoursScore(''), null);
}

// TEST 8 — communication multi-select scoring
{
  assert.ok(
    Math.abs(calculateCommunicationScore(['email']) - (1 / 7) * 100) < 1e-9,
  );
  assert.equal(calculateCommunicationScore(CHANNEL_ALL()), 100);
}

// TEST 9 — Other interest does not increase score
{
  assert.equal(calculateActionInterestScore(['other']), 0);
  assert.ok(
    Math.abs(calculateActionInterestScore(['education', 'other']) - 10) < 1e-9,
  );
  let input = createBlankInput();
  input = toggleInterest(input, 'other');
  assert.ok(input.actionInterests.includes('other'));
  assert.equal(input.otherActionInterest, '');
  input = { ...input, otherActionInterest: 'Community gardens' };
  input = toggleInterest(input, 'other');
  assert.ok(!input.actionInterests.includes('other'));
  assert.equal(input.otherActionInterest, '');
}

// TEST 10 — dynamic update after complete
{
  const a = evaluateVolunteerEngagement(
    baseComplete({ volunteeringDuration: 'lt1', weeklyHours: 'lt1h' }),
  );
  const b = evaluateVolunteerEngagement(
    baseComplete({ volunteeringDuration: 'gt10', weeklyHours: 'gt10h' }),
  );
  assert.ok(a.result && b.result);
  assert.ok(b.result!.score > a.result!.score);
}

// TEST 11 — reset / clear
{
  assert.deepEqual(resetVolunteerCalculator(), createBlankInput());
  assert.deepEqual(clearVolunteerCalculator(), createBlankInput());
}

// TEST 12 — share
{
  const result = buildVolunteerEngagementResult(
    baseComplete({
      volunteeringDuration: 'gt10',
      participationActivities: [...ACTIVITY_ALL()],
      weeklyHours: 'gt10h',
      communicationChannels: [...CHANNEL_ALL()],
      actionInterests: [...INTEREST_SCORED_ALL()],
    }),
  );
  assert.ok(result);
  const summary = formatResultSummary(
    result!,
    'https://example.com/tools/volunteer-engagement-profile-calculator',
  );
  assert.ok(summary.includes('100'));
  assert.ok(summary.includes('Volunteer Ambassador'));
  assert.ok(summary.includes('https://example.com'));
}

// TEST 13 — scoring boundaries
{
  assert.equal(classifyVolunteerProfile(25), 'emerging');
  assert.equal(classifyVolunteerProfile(26), 'active');
  assert.equal(classifyVolunteerProfile(50), 'active');
  assert.equal(classifyVolunteerProfile(51), 'engaged');
  assert.equal(classifyVolunteerProfile(75), 'engaged');
  assert.equal(classifyVolunteerProfile(76), 'ambassador');
  assert.equal(classifyVolunteerProfile(0), 'emerging');
  assert.equal(classifyVolunteerProfile(100), 'ambassador');
}

// Category helpers
{
  assert.equal(calculateExperienceScore('lt1'), 10);
  assert.equal(calculateExperienceScore('gt10'), 100);
  assert.equal(calculateParticipationScore([]), 0);
  assert.equal(calculateParticipationScore([...ACTIVITY_ALL()]), 100);
  assert.equal(
    calculateVolunteerEngagementScore({
      experience: 100,
      activities: 100,
      weeklyHours: 100,
      communication: 100,
      interests: 100,
    }),
    100,
  );
}

{
  const r = buildVolunteerEngagementResult(WORKED_EXAMPLE.inputs)!;
  assert.equal(r.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(r.profileId, WORKED_EXAMPLE.outputs.profileId);
  assert.equal(r.profileTitle, WORKED_EXAMPLE.outputs.profileTitle);
}

console.log('volunteer-engagement calculation.test.ts: all tests passed');
