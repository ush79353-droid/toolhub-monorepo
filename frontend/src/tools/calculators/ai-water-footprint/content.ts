import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AI_WATER_FOOTPRINT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const AI_WATER_FOOTPRINT_FAQS = [
  {
    question: 'Where do the per-prompt numbers come from?',
    answer:
      'They are Omni Calculator’s published model factors (water mL and energy Wh per prompt), which change as providers update estimates.',
  },
  {
    question: 'What do the yearly comparisons mean?',
    answer:
      'Daily water use is annualized with 365.25 days and compared to a 90 L shower and a 500 mL bottle.',
  },
] as const;
