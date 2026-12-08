import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GRAIN_BIN_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GRAIN_BIN_FAQS = [
  {
    question: 'How are bushels calculated?',
    answer:
      'Omni converts cubic meters with Bu = m³ × 0.7786 after summing cylinder/box and any roof or hopper volumes.',
  },
  {
    question: 'What density should I use?',
    answer:
      'Enter the bulk density for your grain and moisture (kg/m³). Do not assume a single crop standard when you know the product density.',
  },
] as const;
