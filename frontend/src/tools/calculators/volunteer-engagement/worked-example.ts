/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Active volunteer profile (mid scores)',
  inputs: {
    volunteeringDuration: '1-2',
    participationActivities: ['digital', 'online-meetings', 'admin'],
    weeklyHours: '1-3h',
    communicationChannels: ['email', 'whatsapp'],
    actionInterests: ['education', 'communications'],
    otherActionInterest: '',
  },
  outputs: {
    score: 28,
    profileId: 'active' as const,
    profileTitle: 'Active Volunteer',
  },
  prose:
    'With 1–2 years of experience, three activity types, 1–3 weekly hours, two channels, and two interests, the engagement score is 28/100 (Active Volunteer).',
} as const;