import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const METAL_ROOF_COST_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Metal roof cost' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const METAL_ROOF_COST_FAQS = [
  {
    question: 'How many panels for a 10×12 m roof with 100×50 cm panels?',
    answer:
      'Roof area 120 m² ÷ 0.5 m² = 240 panels before waste. With Omni’s suggested 10% extra: 264 panels.',
  },
] as const;
