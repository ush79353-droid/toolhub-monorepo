import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GDU_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GDU_FAQS = [
  {
    question: 'What are growing degree units?',
    answer:
      'GDU (growing degree days) accumulate heat above a crop base temperature, capped at a maximum useful temperature.',
  },
  {
    question: 'Why set a maximum growing temperature?',
    answer:
      'Omni caps the daily high at the crop ceiling so extreme heat above the useful range does not inflate GDU.',
  },
] as const;
