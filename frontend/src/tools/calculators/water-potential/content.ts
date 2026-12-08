import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WATER_POTENTIAL_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const WATER_POTENTIAL_FAQS = [
  {
    question: 'Can potentials be negative?',
    answer:
      'Yes. Osmotic and matric potentials are often negative; the total is their algebraic sum.',
  },
  {
    question: 'What unit is used?',
    answer: 'Results are in bar (1 bar = 10⁵ Pa), matching Omni’s default.',
  },
] as const;
