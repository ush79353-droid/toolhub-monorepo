/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Serum osmolality with ethanol',
  inputs: {
    sodiumMeqL: 140,
    bunMgDl: 14,
    glucoseMgDl: 90,
    ethanolMgDl: 37,
  },
  outputs: {
    osmolality: 300,
    formattedOsmolality: '300',
  },
  prose:
    'With Na 140, BUN 14 mg/dL, glucose 90 mg/dL, and ethanol 37 mg/dL, calculated serum osmolality is 300.',
} as const;
