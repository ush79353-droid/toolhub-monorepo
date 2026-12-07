import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CONCRETE_DRIVEWAY_COST_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Driveway Cost' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const CONCRETE_DRIVEWAY_COST_FAQS = [
  {
    question: 'Omni example: 100×4 m slab at 15 cm with 8 cm gravel?',
    answer:
      'Concrete 60 m³, gravel 32 m³, rebar ≈2,556 m (426×6 m bars), forms 208 m.',
  },
] as const;
