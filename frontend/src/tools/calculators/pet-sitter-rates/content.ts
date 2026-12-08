import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PET_SITTER_RATES_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PET_SITTER_RATES_FAQS = [
  {
    question: 'How is the hourly rate calculated?',
    answer:
      'Omni uses rate = total pet sitting cost ÷ (hours per day × days of care).',
  },
  {
    question: 'What currency is used?',
    answer: 'Amounts are entered and shown in PKR with no currency conversion.',
  },
] as const;
