import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PASSIVE_HOUSE_SAVINGS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PASSIVE_HOUSE_SAVINGS_FAQS = [
  {
    question: 'What energy demand does a passive house use here?',
    answer:
      'The Omni model default is 15 kWh/m²·year for a passive house, 22.5 for a highly efficient house, and 110 for a regular house. You can change these under further attributes.',
  },
  {
    question: 'How is payback calculated?',
    answer:
      'Extra construction cost versus the regular house is divided by annual heating savings from lower gas use at your PKR/m³ price.',
  },
] as const;
