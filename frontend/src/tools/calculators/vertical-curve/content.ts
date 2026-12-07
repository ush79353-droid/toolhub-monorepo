import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VERTICAL_CURVE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Vertical curves' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const VERTICAL_CURVE_FAQS = [
  {
    question: 'How is PVI elevation found?',
    answer:
      'For a symmetric curve, EPVI = EBVC + g₁ × (L/2) with g₁ as a decimal grade.',
  },
] as const;
