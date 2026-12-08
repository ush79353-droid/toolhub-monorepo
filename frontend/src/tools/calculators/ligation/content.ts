import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LIGATION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const LIGATION_FAQS = [
  {
    question: 'How is insert mass calculated?',
    answer:
      'Omni uses insert ng = vector ng × (insert kb ÷ vector kb) × the chosen insert:vector molar ratio.',
  },
  {
    question: 'Which ratios are supported?',
    answer: 'Omni’s dropdown offers 1:1, 2:1, 3:1 (default), 5:1, and 7:1.',
  },
] as const;
