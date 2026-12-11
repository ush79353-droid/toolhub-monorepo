/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2 ms pulse on an 8 ms period',
  inputs: {
    pulseOnNs: 2000000,
    periodNs: 8000000,
    resultTimeUnit: 'ms' as const,
  },
  outputs: {
    dutyCyclePct: 25,
    pulseOnNs: 2000000,
    pulseOffNs: 6000000,
    periodNs: 8000000,
    frequencyHz: 125,
    displayDuty: '25 %',
    displayPulseOn: '2 ms',
    displayPulseOff: '6 ms',
    displayPeriod: '8 ms',
    displayFrequency: '125 Hz',
  },
  prose:
    'A 2 ms pulse on an 8 ms period is a 25% duty cycle at 125 Hz, with 6 ms pulse-off.',
} as const;
