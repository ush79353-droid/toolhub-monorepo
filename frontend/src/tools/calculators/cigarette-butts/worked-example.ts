/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weekly heavy-traffic cleanup for one year',
  inputs: {
    mode: 'regular' as const,
    participants: '1',
    timeMinutes: '20',
    frequencyPerWeek: '1',
    areaId: 'heavy',
    vesselId: '1l',
    customVesselL: '',
  },
  outputs: {
    buttsCollected: 6522,
    containersFilled: 38.4,
    waterSavedL: 5218,
    plasticPreventedKg: 1.13,
    childrenHospitalizationProxy: 1087,
    dogsFatalProxy: 188,
    periodLabel: 'per year',
  },
  prose:
    'One person cleaning a heavy-traffic area for 20 minutes once a week collects about 6,522 butts per year, filling about 38.4 one-liter containers and saving about 5,218 L of water-equivalent pollution.',
} as const;
