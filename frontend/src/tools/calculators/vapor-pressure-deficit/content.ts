import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VPD_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const VPD_FAQS = [
  {
    question: 'What units is VPD in?',
    answer: 'Kilopascals (kPa), using Tetens saturation vapor pressure.',
  },
  {
    question: 'When should I enter canopy temperature?',
    answer:
      'When you measure leaf/canopy temperature separately — otherwise air VPD is shown.',
  },
] as const;
