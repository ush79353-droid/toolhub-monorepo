import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PAVER_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Paver Calculator Does' },
  { id: 'formula', label: 'Area and Count Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PAVER_FAQS = [
  {
    question: 'Is waste included?',
    answer:
      'No hidden waste factor is applied. Round-up is only from ceil(area × pavers/m²). Add extra for cuts/patterns if needed.',
  },
] as const;
