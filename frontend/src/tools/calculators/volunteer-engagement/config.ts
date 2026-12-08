/**
 * Volunteer Engagement Profile — centralized questionnaire & scoring config.
 * Product scoring model (not a scientifically validated measure).
 */

export const SCORING_VERSION = 'volunteer-engagement-v1' as const;

export const WEIGHTS = {
  experience: 0.2,
  activities: 0.25,
  weeklyHours: 0.25,
  communication: 0.1,
  interests: 0.2,
} as const;

export type DurationId =
  | 'lt1'
  | '1-2'
  | '3-5'
  | '6-10'
  | 'gt10';

export const DURATION_OPTIONS: readonly {
  id: DurationId;
  label: string;
  score: number;
}[] = [
  { id: 'lt1', label: 'Less than 1 year', score: 10 },
  { id: '1-2', label: '1–2 years', score: 30 },
  { id: '3-5', label: '3–5 years', score: 55 },
  { id: '6-10', label: '6–10 years', score: 75 },
  { id: 'gt10', label: 'More than 10 years', score: 100 },
] as const;

export type ActivityId =
  | 'digital'
  | 'online-meetings'
  | 'online-events'
  | 'in-person-events'
  | 'admin'
  | 'content'
  | 'communication-support'
  | 'organize'
  | 'invite'
  | 'awareness';

export const ACTIVITY_OPTIONS: readonly {
  id: ActivityId;
  label: string;
}[] = [
  {
    id: 'digital',
    label:
      'Digital activism (sharing, commenting and engaging with campaigns)',
  },
  { id: 'online-meetings', label: 'Online meetings' },
  { id: 'online-events', label: 'Online events' },
  { id: 'in-person-events', label: 'In-person events' },
  { id: 'admin', label: 'Administrative support' },
  { id: 'content', label: 'Content creation' },
  { id: 'communication-support', label: 'Communication support' },
  { id: 'organize', label: 'Helping organize activities' },
  { id: 'invite', label: 'Inviting new volunteers' },
  { id: 'awareness', label: 'Supporting awareness campaigns' },
] as const;

export const ACTIVITY_COUNT = ACTIVITY_OPTIONS.length; // 10

export type WeeklyHoursId =
  | 'gt10h'
  | '7-10h'
  | '4-6h'
  | '1-3h'
  | 'lt1h';

export const WEEKLY_HOURS_OPTIONS: readonly {
  id: WeeklyHoursId;
  label: string;
  score: number;
}[] = [
  { id: 'gt10h', label: 'More than 10 hours per week', score: 100 },
  { id: '7-10h', label: '7–10 hours per week', score: 80 },
  { id: '4-6h', label: '4–6 hours per week', score: 55 },
  { id: '1-3h', label: '1–3 hours per week', score: 30 },
  { id: 'lt1h', label: 'Less than 1 hour per week', score: 10 },
] as const;

export type ChannelId =
  | 'whatsapp'
  | 'email'
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'website'
  | 'online-meetings-ch';

export const CHANNEL_OPTIONS: readonly {
  id: ChannelId;
  label: string;
}[] = [
  { id: 'whatsapp', label: 'WhatsApp groups' },
  { id: 'email', label: 'Email' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'website', label: 'Website' },
  { id: 'online-meetings-ch', label: 'Online meetings' },
] as const;

export const CHANNEL_COUNT = CHANNEL_OPTIONS.length; // 7

export type InterestId =
  | 'plant-based'
  | 'public-policy'
  | 'rescue'
  | 'protection'
  | 'legal'
  | 'communications'
  | 'education'
  | 'other-org-events'
  | 'in-person-activism'
  | 'welfare-commitments'
  | 'other';

/** Countable interests for scoring (excludes Other). */
export const INTEREST_OPTIONS: readonly {
  id: InterestId;
  label: string;
  countsTowardScore: boolean;
}[] = [
  { id: 'plant-based', label: 'Plant-based advocacy', countsTowardScore: true },
  {
    id: 'public-policy',
    label: 'Public policy and advocacy',
    countsTowardScore: true,
  },
  {
    id: 'rescue',
    label: 'Animal rescue and rehabilitation',
    countsTowardScore: true,
  },
  {
    id: 'protection',
    label: 'Animal protection and cruelty reporting',
    countsTowardScore: true,
  },
  { id: 'legal', label: 'Legal support', countsTowardScore: true },
  { id: 'communications', label: 'Communications', countsTowardScore: true },
  {
    id: 'education',
    label: 'Education and awareness',
    countsTowardScore: true,
  },
  {
    id: 'other-org-events',
    label: 'Participation in events organized by other organizations',
    countsTowardScore: true,
  },
  {
    id: 'in-person-activism',
    label: 'In-person activism',
    countsTowardScore: true,
  },
  {
    id: 'welfare-commitments',
    label: 'Supporting animal welfare commitments',
    countsTowardScore: true,
  },
  { id: 'other', label: 'Other', countsTowardScore: false },
] as const;

export const INTEREST_SCORE_DENOMINATOR = INTEREST_OPTIONS.filter(
  (o) => o.countsTowardScore,
).length; // 10

export type ProfileId =
  | 'emerging'
  | 'active'
  | 'engaged'
  | 'ambassador';

export const PROFILE_THRESHOLDS: readonly {
  id: ProfileId;
  min: number;
  max: number;
  title: string;
  description: string;
}[] = [
  {
    id: 'emerging',
    min: 0,
    max: 25,
    title: 'Emerging Volunteer',
    description:
      'You are beginning your volunteer journey and exploring ways to contribute. Your interests and early participation provide an opportunity to discover activities that match your availability and goals.',
  },
  {
    id: 'active',
    min: 26,
    max: 50,
    title: 'Active Volunteer',
    description:
      'You are developing a consistent volunteer routine and participating in activities that support your chosen causes. Continuing to build connections and participate regularly can strengthen your engagement.',
  },
  {
    id: 'engaged',
    min: 51,
    max: 75,
    title: 'Engaged Volunteer',
    description:
      'You demonstrate an established level of involvement through your activities, time commitment, and connections with the organization. Your continued participation contributes to a stronger volunteer community.',
  },
  {
    id: 'ambassador',
    min: 76,
    max: 100,
    title: 'Volunteer Ambassador',
    description:
      'You demonstrate a high level of volunteer engagement across several participation areas. You may be well positioned to encourage participation, support campaigns, and help strengthen community involvement.',
  },
] as const;

export const MODEL_NOTE =
  'Engagement score (0–100) weights experience 20%, activities 25%, weekly hours 25%, communication 10%, and interests 20%. This is a product self-assessment model — not a certification or scientifically validated ranking.';

export const DISCLAIMER =
  'Educational self-assessment only. Profiles are illustrative labels based on your answers, not official volunteer ranks or employment evaluations.';

export const GUIDANCE_NOTE =
  'Answer all five sections. Your engagement score and profile update automatically when the questionnaire is complete.';

export const EMPTY_RESULT_MESSAGE =
  'Complete all five questions to see your volunteer engagement score and profile.';
