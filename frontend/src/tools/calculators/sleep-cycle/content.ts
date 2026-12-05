import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'Sleep Cycles' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const SC_FAQS = [
  {
    question: 'How long is a sleep cycle?',
    answer:
      'This tool defaults to 90 minutes as a common average. Real cycle lengths vary. Use custom length if you prefer another average.',
  },
] as const;
