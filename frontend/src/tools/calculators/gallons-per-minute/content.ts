import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GALLONS_PER_MINUTE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Gallons Per Minute' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GALLONS_PER_MINUTE_FAQS = [
  {
    question: 'Flow for 30 US gal in 60 seconds?',
    answer: 'Q = 30/60×60 = 30 US gal/min.',
  },
] as const;
