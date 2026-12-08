import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HAMSTER_AGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const HAMSTER_AGE_FAQS = [
  {
    question: 'How is hamster age converted?',
    answer:
      'Omni maps hamster age in months through a piecewise schedule up to 36 months into approximate human years.',
  },
  {
    question: 'What units can I enter?',
    answer:
      'Months (default), years, or days — days and years are converted to months before Omni’s get_age map.',
  },
] as const;
