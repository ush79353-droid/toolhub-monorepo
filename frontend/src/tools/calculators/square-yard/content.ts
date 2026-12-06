import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SQUARE_YARD_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Square Yards' },
  { id: 'formula', label: 'Area and Cost' },
  { id: 'faq', label: 'FAQ' },
];

export const SQUARE_YARD_FAQS = [
  {
    question: 'How many square feet are in a square yard?',
    answer: 'Nine. Convert each length from feet to yards by dividing by 3, then multiply.',
  },
] as const;
