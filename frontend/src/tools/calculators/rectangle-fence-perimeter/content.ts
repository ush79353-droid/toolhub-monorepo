import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RECTANGLE_FENCE_PERIMETER_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Long Is a Rectangle Fence?' },
  { id: 'formula', label: 'Perimeter and Gate Opening' },
  { id: 'faq', label: 'FAQ' },
];

export const RECTANGLE_FENCE_PERIMETER_FAQS = [
  {
    question: 'How much fence for a 30 m × 20 m plot?',
    answer:
      'Perimeter = 2 × (30 + 20) = 100 m. Area = 600 m² = 0.06 ha. Subtract any gate width from the perimeter.',
  },
] as const;
