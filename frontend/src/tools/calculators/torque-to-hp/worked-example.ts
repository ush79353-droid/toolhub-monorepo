/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 N·m at 3000 rpm to mechanical horsepower',
  inputs: {
    primary: 'torque' as const,
    secondary: 'speed' as const,
    powerVia: 'power' as const,
    torque: 100,
    speed: 3000,
    power: null,
    horsepower: null,
    torqueUnit: 'Nm' as const,
    speedUnit: 'rpm' as const,
    powerUnit: 'kW' as const,
    hpUnit: 'hp' as const,
  },
  outputs: {
    torqueNm: 100,
    angularSpeedRadS: 314.1592653589793,
    powerW: 31415.926535897932,
    horsepower: 42.129451449733736,
    torqueDisplay: 100,
    speedDisplay: 3000,
    powerDisplay: 31.41592653589793,
    horsepowerDisplay: 42.129451449733736,
  },
  prose:
    'At 100 N·m and 3,000 rpm, shaft power is 31.41592653589793 kW (31,415.926535897932 W), or 42.129451449733736 mechanical horsepower.',
} as const;
