/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Plain-steel E4 at 25.5 in scale',
  inputs: {
    scaleLength: '25.5',
    lengthUnit: 'in' as const,
    note: 'E' as const,
    octave: 4,
    frequencyMode: 'pitch' as const,
    frequencyHz: '',
    a4Hz: '440',
    stringType: 'plain-steel' as const,
    gauge: '0.010',
    gaugeUnit: 'in' as const,
    density: '',
    densityUnit: 'kg/m' as const,
    densityLocked: false,
    tensionUnit: 'lbf' as const,
  },
  outputs: {
    scaleLengthM: 0.6476999999999999,
    scaleLengthLabel: '25.5 in',
    noteLabel: 'E4',
    midi: 64,
    frequencyHz: 329.6275569128699,
    frequencyLabel: '329.6276 Hz',
    gaugeM: 0.000254,
    gaugeLabel: '0.01 in',
    densityKgPerM: 0.0003977653710915357,
    densityLabel: '0.00039777 kg/m',
    densitySource: 'estimated' as const,
    tensionN: 72.52400514501794,
    tensionDisplay: 16.304044946964257,
    tensionLabel: '16.304 lbf',
    tensionUnit: 'lbf' as const,
  },
  prose:
    'A plain-steel 0.01 in string at E4 on a 25.5 in scale (≈329.6276 Hz) has an estimated tension of 16.304 lbf (72.52 N).',
} as const;
