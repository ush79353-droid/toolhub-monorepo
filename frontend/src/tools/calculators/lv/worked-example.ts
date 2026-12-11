/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ASE cube LV mass for female with BSA 1.7',
  inputs: {
    sex: 'female' as const,
    bsaM2: 1.7,
    lveddCm: 4.5,
    ivsdCm: 0.9,
    pwdCm: 0.9,
  },
  outputs: {
    lvMassG: 132.8,
    lvmiGPerM2: 78.1,
    rwt: 0.4,
    bsaM2: 1.7,
    formattedMass: '132.8',
    formattedLvmi: '78.1',
    formattedRwt: '0.4',
  },
  prose:
    'For a female with BSA 1.7 m², LVEDD 4.5 cm, IVSd 0.9 cm, and PWd 0.9 cm, ASE LV mass is 132.8 g, LVMI is 78.1 g/m², and RWT is 0.4.',
} as const;
