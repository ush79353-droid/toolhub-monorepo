/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ten attendees at $24/hr for 30 minutes',
  inputs: {
    hourlyRates: [24, 24, 24, 24, 24, 24, 24, 24, 24, 24],
    durationMinutes: 30,
  },
  outputs: {
    laborCost: 120,
  },
  prose:
    'A 30-minute meeting with 10 attendees each earning $24 per hour costs $120 in labor.',
} as const;
