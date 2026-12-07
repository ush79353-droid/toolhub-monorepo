import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BASAL_AREA_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const BASAL_AREA_FAQS = [
  {
    question: 'What is DBH?',
    answer:
      'Diameter at breast height — typically measured about 1.3 m (Europe/Canada/Australia) or 4.5 ft (US) above ground.',
  },
  {
    question: 'Why m² from cm DBH?',
    answer:
      'DBH is entered in centimetres and converted so basal area is reported in square metres: BA = π(DBH_m/2)².',
  },
] as const;
