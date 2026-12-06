import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LADDER_ANGLE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Ladder Angle' },
  { id: 'formula', label: 'Right-Triangle Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const LADDER_ANGLE_FAQS = [
  {
    question: 'What is the 4 to 1 ladder rule?',
    answer:
      'For every 4 units of reach height, place the ladder bottom about 1 unit from the wall (~76° ground angle). This calculator shows R/4 as a reference.',
  },
] as const;
