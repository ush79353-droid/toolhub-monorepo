import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const REM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is REM?' },
  { id: 'model', label: 'Cycle Model' },
  { id: 'faq', label: 'FAQ' },
];

export const REM_FAQS = [
  {
    question: 'Can this calculator predict my real REM stages?',
    answer:
      'No. It uses an average sleep-cycle length (often ~90 minutes) to suggest wake and illustrative cycle-end times. Actual REM timing needs sleep study or wearable data.',
  },
] as const;
