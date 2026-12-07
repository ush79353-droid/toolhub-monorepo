import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CAT_CHOCOLATE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Dose math' },
  { id: 'faq', label: 'FAQ' },
];

export const CAT_CHOCOLATE_FAQS = [
  {
    question: 'Is any chocolate safe for cats?',
    answer:
      'No. Treat any ingestion as a reason to call a veterinarian; white chocolate is lower risk by weight but still not food for cats.',
  },
  {
    question: 'When do symptoms start?',
    answer:
      'Often within about 4 hours; monitor closely for at least 24 hours and seek care if anything seems wrong.',
  },
] as const;
