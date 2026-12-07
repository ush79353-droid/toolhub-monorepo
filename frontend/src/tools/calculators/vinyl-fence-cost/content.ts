import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VINYL_FENCE_COST_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Vinyl Fence Material Cost' },
  { id: 'formula', label: 'Counts × Unit Prices' },
  { id: 'faq', label: 'FAQ' },
];

export const VINYL_FENCE_COST_FAQS = [
  {
    question: 'How do I calculate the cost of a vinyl fence?',
    answer:
      'total = columns×column price + panels×panel price + tie beams×tie-beam price. Example: 30×20 + 116×18 + 29×12 = 3,036 (same currency units).',
  },
] as const;
