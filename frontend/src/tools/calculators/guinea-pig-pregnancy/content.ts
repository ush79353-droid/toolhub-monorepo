import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GUINEA_PIG_PREGNANCY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GUINEA_PIG_PREGNANCY_FAQS = [
  {
    question: 'How long is guinea pig gestation?',
    answer:
      'Omni uses a 65-day midpoint with an estimated window from day 59 to day 72 after breeding.',
  },
  {
    question: 'Can I enter either date?',
    answer:
      'Yes — edit breeding date to compute due date, or edit due date to back-calculate breeding (+/− 65 days).',
  },
] as const;
