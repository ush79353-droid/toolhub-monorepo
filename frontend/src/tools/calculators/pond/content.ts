import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const POND_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Pond' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const POND_FAQS = [
  {
    question: 'How many litres in a 2 m diameter pond 0.6 m deep?',
    answer:
      'Area = π m² ≈ 3.1416; volume ≈ 1.88496 m³ ≈ 1,885 L (~498 US gal).',
  },
] as const;
