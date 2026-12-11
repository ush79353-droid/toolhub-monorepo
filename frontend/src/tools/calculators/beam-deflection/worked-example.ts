/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simply-supported pine bench midspan load',
  inputs: {
    support: 'simply-supported' as const,
    simplyLoad: 'midspan' as const,
    cantileverLoad: 'end-point' as const,
    L_m: 1.5,
    P_N: 400,
    a_m: 0,
    w_Npm: 0,
    M_Nm: 0,
    E_Pa: 6.8e9,
    I_m4: 1.6e-6,
    EI_Nm2: null,
  },
  outputs: {
    deltaMaxM: 0.002585018382352941,
    deltaMaxMm: 2.585,
    eiNMm2: 10880,
    caseLabel: 'Simply supported / midspan',
  },
  prose:
    'A simply-supported midspan point load of 400 N on a 1.5 m pine beam (E = 6.8e9 Pa, I = 1.6e-6 m⁴) deflects about 2.585 mm.',
} as const;
