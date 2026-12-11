/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three around-the-clock doses from 07:00',
  inputs: {
    mode: 'three' as const,
    firstDoseTime: '07:00',
  },
  outputs: {
    mode: 'three' as const,
    doseCount: 3,
    intervalMinutes: 480,
    doseMinutesOfDay: [420, 900, 1380],
    formattedDoseTimes: ['07:00 AM', '03:00 PM', '11:00 PM'],
    explanation:
      '3 doses: around-the-clock every 8 hours (24 ÷ 3). Schedule: 07:00 AM · 03:00 PM · 11:00 PM.',
  },
  prose:
    'With a first dose at 07:00 in 3-dose around-the-clock mode, doses fall at 07:00 AM, 03:00 PM, and 11:00 PM (every 8 hours).',
} as const;
