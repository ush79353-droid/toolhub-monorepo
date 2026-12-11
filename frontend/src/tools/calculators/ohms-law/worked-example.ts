/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Voltage and current to resistance and power',
  inputs: {
    pair: 'VI' as const,
    known: ['V', 'I'] as const,
    calculated: ['R', 'P'] as const,
    voltage: 110,
    voltageUnit: 'V' as const,
    current: 0.2,
    currentUnit: 'A' as const,
    resistanceUnit: 'ohm' as const,
    powerUnit: 'W' as const,
  },
  outputs: {
    resistanceOhm: 550,
    powerW: 22,
    displayResistance: 550,
    displayPower: 22,
    formulaUsed: 'R = V / I · P = V × I',
    summaryText: 'V 110 V · I 0.2 A · R 550 Ω · P 22 W',
  },
  prose:
    'With 110 V and 0.2 A, Ohm’s law gives resistance 550 Ω and power 22 W.',
} as const;
