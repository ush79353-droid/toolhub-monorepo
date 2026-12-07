import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VINYL_FENCE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Prefab Vinyl Fence Parts' },
  { id: 'formula', label: 'Spans, Layers, and Counts' },
  { id: 'faq', label: 'FAQ' },
];

export const VINYL_FENCE_FAQS = [
  {
    question: 'How many columns for a 10 m fence with 2 m panels and 10 cm columns?',
    answer:
      'Span length = 2.1 m. Spans = ceil((10 − 0.1) / 2.1) = 5. Columns = 5 + 1 = 6.',
  },
] as const;
