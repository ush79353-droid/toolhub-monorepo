import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GRAVEL_DRIVEWAY_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Gravel driveway' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GRAVEL_DRIVEWAY_FAQS = [
  {
    question: 'How much gravel for 100 m × 3 m × 15 cm?',
    answer:
      'Volume = 100 × 3 × 0.15 = 45 m³. At 1.25 t/m³ the weight is 56.25 t. At 20 per m³ the material cost is 900.',
  },
] as const;
