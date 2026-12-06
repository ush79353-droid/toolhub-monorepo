import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LUMBER_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Lumber Weight' },
  { id: 'formula', label: 'Volume × Density' },
  { id: 'faq', label: 'FAQ' },
];

export const LUMBER_WEIGHT_FAQS = [
  {
    question: 'Are these green or dry densities?',
    answer:
      'Omni lumber-weight species values follow the air-dry density chart on that page (Alder red ≈ 28 lb/ft³).',
  },
] as const;
