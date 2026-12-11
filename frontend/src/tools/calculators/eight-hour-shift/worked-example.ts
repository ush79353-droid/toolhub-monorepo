/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '9 AM start, 8 paid hours, 30-minute unpaid break',
  inputs: {
    startHour: '9',
    startMinute: '00',
    startPeriod: 'AM' as const,
    durationAmount: '8',
    durationUnit: 'hours' as const,
    simpleBreakAmount: '30',
    calculationMode: 'paid-working-hours' as const,
    timeFormat: '12-hour' as const,
  },
  outputs: {
    startTimeLabel: '9:00 AM',
    endTimeLabel: '5:30 PM',
    paidWorkingMinutes: 480,
    unpaidBreakMinutes: 30,
    totalElapsedMinutes: 510,
    dayOffset: 0,
  },
  prose:
    'A shift starting at 9:00 AM with 8 paid working hours and a 30-minute unpaid break ends at 5:30 PM.',
} as const;
