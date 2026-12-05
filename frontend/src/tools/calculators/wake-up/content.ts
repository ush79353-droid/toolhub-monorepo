import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WU_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What time should I wake up?' },
  { id: 'how-to', label: 'How to use' },
  { id: 'faq', label: 'FAQ' },
];

export const WU_FAQS = [
  {
    question: 'What time should I wake up if I go to sleep at 11?',
    answer:
      'With a 15-minute fall-asleep latency and 90-minute cycles: about 05:15 (4 cycles), 06:45 (5), or 08:15 (6). Individual timing varies.',
  },
] as const;
