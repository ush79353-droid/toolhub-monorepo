import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PINE_STRAW_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PINE_STRAW_FAQS = [
  {
    question: 'How many square feet does one bale cover?',
    answer:
      'Omni defaults to 40 ft² per bale (about 35–40 ft² at 2–3 inch depth). Adjust coverage in settings.',
  },
  {
    question: 'Do you round up bales?',
    answer: 'Yes. Partial bales are rounded up to whole bales.',
  },
] as const;
