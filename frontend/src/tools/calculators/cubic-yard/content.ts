import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CUBIC_YARD_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Cubic Yards' },
  { id: 'formula', label: 'Conversion' },
  { id: 'faq', label: 'FAQ' },
];

export const CUBIC_YARD_FAQS = [
  {
    question: 'Path 20×3 ft × 3 in deep?',
    answer: '15 ft³ ÷ 27 ≈ 0.556 cu yd.',
  },
] as const;
