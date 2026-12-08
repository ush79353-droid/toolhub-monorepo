import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CRYPTOCURRENCY_FOOTPRINT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const CRYPTOCURRENCY_FOOTPRINT_FAQS = [
  {
    question: 'Are the prices live?',
    answer:
      'No. Defaults come from Omni’s 2018/2021 Krause & Tolaymat snapshot tables. You can edit prices, but they are not live feeds.',
  },
  {
    question: 'Why show kWh if the model uses MJ?',
    answer:
      'Omni stores energy intensity in MJ per US$1 and displays kWh by dividing by 3.6.',
  },
] as const;
