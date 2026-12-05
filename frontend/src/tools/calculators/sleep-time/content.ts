import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ST_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: "What's sleep time?" },
  { id: 'how-to', label: 'How to use' },
  { id: 'faq', label: 'FAQ' },
];

export const ST_FAQS = [
  {
    question: 'How do I determine what time I should go to sleep?',
    answer:
      'Pick a wake time and a cycle count (often 5–6). Subtract fall-asleep latency plus N × ~90 minutes from the wake time. Example: wake 07:00, latency 15, 5 cycles → bedtime 23:15.',
  },
  {
    question: 'How much sleep do I need to not feel tired?',
    answer:
      'Many adults feel better after about 5–6 complete average cycles (~7.5–9 hours) plus time to fall asleep. Needs vary; this tool is educational only.',
  },
] as const;
