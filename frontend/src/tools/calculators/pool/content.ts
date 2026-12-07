import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const POOL_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Pool volume' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const POOL_FAQS = [
  {
    question: 'How much water for a 50×12 ft pool 4–6 ft deep?',
    answer:
      'Average depth 5 ft. Volume ≈ 22,442 US gallons (~84,946 L) for a rectangle.',
  },
] as const;
