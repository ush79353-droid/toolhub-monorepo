import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const THREAD_PITCH_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Thread pitch' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const THREAD_PITCH_FAQS = [
  {
    question: 'What is the pitch of a 2-inch bolt with 48 threads?',
    answer: 'P = 2 / 48 ≈ 0.04167 in (about 1.058 mm). TPI = 24.',
  },
] as const;
