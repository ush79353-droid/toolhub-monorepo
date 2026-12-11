/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Medium natural tree vs DIY book tree',
  inputs: {
    desire: 'buy',
    treeType: 'natural',
    treeSize: 'medium',
    drive: 'drive',
    pickupDistanceKm: '5',
    endOfLife: 'landfill',
    altType: 'book',
    diySize: 'medium',
  },
  outputs: {
    currentKg: 21.046,
    alternativeKg: 0,
    savedKg: 21.046,
    bookCount: 31,
    interpretation:
      'Current tree ≈ 21.05 kg CO₂e (cradle-to-grave estimate). DIY book tree is modeled as 0 kg when you reuse what you already own. About 31 books for the book-tree geometry. Saved ≈ 21.05 kg CO₂e vs your current tree.',
  },
  prose:
    'A medium natural Christmas tree driven 5 km and sent to landfill has about 21.046 kg CO₂e, while a DIY book tree of about 31 books is modeled as 0 kg — saving 21.046 kg CO₂e.',
} as const;
