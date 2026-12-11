/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'HOMA-IR from fasting glucose and insulin',
  inputs: {
    glucoseMgDl: 90,
    insulinUuMl: 10,
  },
  outputs: {
    homaIr: 2.2222222222222223,
    quicki: 0.33849624626442276,
    formattedHomaIr: '2.22',
    formattedQuicki: '0.338',
  },
  prose:
    'With fasting glucose 90 mg/dL and fasting insulin 10 µU/mL, HOMA-IR is 2.22 and QUICKI is 0.338.',
} as const;
