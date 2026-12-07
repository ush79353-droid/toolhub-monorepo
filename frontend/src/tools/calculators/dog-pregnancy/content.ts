import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_PREG_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Gestation' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_PREG_FAQS = [
  {
    question: 'How is the due date calculated?',
    answer:
      'Omni uses mating date + 63 days for the estimated due date (and the reverse when you enter a due date).',
  },
  {
    question: 'Is 63 days exact for every dog?',
    answer:
      'No — gestation varies. Treat the result as an estimate and confirm timing with a veterinarian.',
  },
] as const;
