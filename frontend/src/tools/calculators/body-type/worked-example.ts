/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourglass from 90/60/80/90 cm',
  inputs: {
    bustText: '90',
    bustUnit: 'cm' as const,
    waistText: '60',
    waistUnit: 'cm' as const,
    highHipText: '80',
    highHipUnit: 'cm' as const,
    hipText: '90',
    hipUnit: 'cm' as const,
  },
  outputs: {
    shapeId: 'hourglass',
    shapeLabel: 'Hourglass',
    whr: 0.667,
    formattedWhr: '0.667',
  },
  prose:
    'With bust 90 cm, waist 60 cm, high hip 80 cm, and hip 90 cm, the apparel body type is Hourglass (WHR 0.667).',
} as const;
