import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const THREAD_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Metric threads' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const THREAD_FAQS = [
  {
    question: 'How do I calculate pitch diameter?',
    answer:
      'H = P × √3 / 2, then d₂ = d − 2 × (3/8) × H. For M10 × 1.5 that yields about 9.026 mm.',
  },
  {
    question: 'What does 5g6g mean?',
    answer:
      'Pitch-diameter grade 5 and major-diameter grade 6, both with external position g (negative fundamental deviation).',
  },
] as const;
