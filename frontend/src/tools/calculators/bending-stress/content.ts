import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BENDING_STRESS_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Bending Stress Calculator Does' },
  { id: 'formula', label: 'How Stress Is Calculated' },
  { id: 'faq', label: 'FAQ' },
];

export const BENDING_STRESS_FAQS = [
  {
    question: 'What is the square-beam formula?',
    answer:
      'For side a, σ = 6 M / a³. Omni’s example with a = 0.10 m and M = 200 N·m gives 1.2 MPa.',
  },
] as const;
