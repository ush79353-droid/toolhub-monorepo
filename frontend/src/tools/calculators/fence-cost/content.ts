import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FENCE_COST_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Fence Material Cost' },
  { id: 'formula', label: 'Quantity × Price' },
  { id: 'faq', label: 'FAQ' },
];

export const FENCE_COST_FAQS = [
  {
    question: 'How do I total fence material cost?',
    answer:
      'Sum post, rail, picket, and concrete costs: each is quantity × unit price. Example: 3×5 + 4×2 + 42×1 + 0.5×10 = 70.',
  },
] as const;
