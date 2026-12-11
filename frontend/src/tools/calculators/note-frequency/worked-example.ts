/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Frequency and wavelength of A4',
  inputs: {
    note: 'A' as const,
    octave: 4,
    precision: 2,
    wavelengthUnit: 'm' as const,
  },
  outputs: {
    frequencyHz: 440,
    frequencyLabel: '440.00 Hz',
    wavelengthM: 0.7795454545454545,
    wavelengthLabel: '0.78 m',
    midi: 69,
    scientificName: 'A4',
  },
  prose:
    'Concert pitch A4 is 440.00 Hz with a wavelength of 0.78 m (MIDI 69).',
} as const;
