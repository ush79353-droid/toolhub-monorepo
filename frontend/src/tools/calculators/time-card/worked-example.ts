/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mon–Fri 08:00–17:12 at $20/hr with weekly OT',
  inputs: {
    days: [
      {
        day: 'monday' as const,
        enabled: true,
        shifts: [
          {
            id: 'monday',
            startTime: '08:00',
            endTime: '17:12',
            endsNextDay: false,
            unpaidBreakMinutes: '0',
          },
        ],
      },
      {
        day: 'tuesday' as const,
        enabled: true,
        shifts: [
          {
            id: 'tuesday',
            startTime: '08:00',
            endTime: '17:12',
            endsNextDay: false,
            unpaidBreakMinutes: '0',
          },
        ],
      },
      {
        day: 'wednesday' as const,
        enabled: true,
        shifts: [
          {
            id: 'wednesday',
            startTime: '08:00',
            endTime: '17:12',
            endsNextDay: false,
            unpaidBreakMinutes: '0',
          },
        ],
      },
      {
        day: 'thursday' as const,
        enabled: true,
        shifts: [
          {
            id: 'thursday',
            startTime: '08:00',
            endTime: '17:12',
            endsNextDay: false,
            unpaidBreakMinutes: '0',
          },
        ],
      },
      {
        day: 'friday' as const,
        enabled: true,
        shifts: [
          {
            id: 'friday',
            startTime: '08:00',
            endTime: '17:12',
            endsNextDay: false,
            unpaidBreakMinutes: '0',
          },
        ],
      },
      {
        day: 'saturday' as const,
        enabled: false,
        shifts: [
          {
            id: 'saturday',
            startTime: '08:00',
            endTime: '17:12',
            endsNextDay: false,
            unpaidBreakMinutes: '0',
          },
        ],
      },
      {
        day: 'sunday' as const,
        enabled: false,
        shifts: [
          {
            id: 'sunday',
            startTime: '08:00',
            endTime: '17:12',
            endsNextDay: false,
            unpaidBreakMinutes: '0',
          },
        ],
      },
    ],
    breakMode: 'same' as const,
    sharedBreakMinutes: 0,
    payEnabled: true,
    hourlyRate: 20,
    currency: 'USD' as const,
    overtimeEnabled: true,
    overtimeMode: 'weekly' as const,
    weeklyThresholdMinutes: 2400,
    dailyThresholdMinutes: null,
    overtimeMultiplier: 1.5,
    doubleTimeEnabled: false,
    doubleTimeThresholdMinutes: null,
    doubleTimeMultiplier: 2,
    payPeriod: 'weekly' as const,
  },
  outputs: {
    totalPaidMinutes: 2760,
    regularMinutes: 2400,
    overtimeMinutes: 360,
    regularPay: 800,
    overtimePay: 180,
    totalGrossPay: 980,
    totalBreakMinutes: 0,
    totalGrossMinutes: 2760,
  },
  prose:
    'Five weekday shifts of 08:00–17:12 (46 hours) at $20/hr with weekly overtime after 40 hours pays $980 gross ($800 regular + $180 overtime).',
} as const;
