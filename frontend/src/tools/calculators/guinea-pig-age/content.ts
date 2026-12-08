import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GUINEA_PIG_AGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GUINEA_PIG_AGE_FAQS = [
  {
    question: 'How is guinea pig age converted?',
    answer:
      'Omni uses a piecewise map: up to 2 years ×6+8, mid ages ×3+14, and 20+ years ×2+20.',
  },
  {
    question: 'Can I enter months?',
    answer:
      'Yes — choose months and the tool converts to years before applying Omni’s get_age function.',
  },
] as const;
