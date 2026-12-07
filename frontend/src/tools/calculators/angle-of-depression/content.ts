import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ANGLE_OF_DEPRESSION_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Angle of Depression' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const ANGLE_OF_DEPRESSION_FAQS = [
  {
    question: 'What is the angle for 1.5 m vertical and 3.0 m horizontal?',
    answer: 'θ = arctan(1.5 / 3.0) = arctan(0.5) ≈ 26.565°.',
  },
] as const;
