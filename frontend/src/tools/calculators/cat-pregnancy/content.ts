import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CAT_PREGNANCY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Due date math' },
  { id: 'faq', label: 'FAQ' },
];

export const CAT_PREGNANCY_FAQS = [
  {
    question: 'How long are cats pregnant?',
    answer:
      'About 63 days on average, commonly between 58 and 71 days after mating.',
  },
  {
    question: 'Is the due date exact?',
    answer:
      'No — treat it as a planning window and confirm with a veterinarian.',
  },
] as const;
