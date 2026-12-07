import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ELEVATION_GRADE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Elevation Grade' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const ELEVATION_GRADE_FAQS = [
  {
    question: 'What is a 1 m rise over 20 m run?',
    answer: 'Grade 0.05, 5%, angle ≈ 2.8624°, or 1 in 20.',
  },
] as const;
