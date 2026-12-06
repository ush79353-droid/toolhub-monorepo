import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BEAM_LOAD_QUIZ_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'About This Quiz' },
  { id: 'faq', label: 'FAQ' },
];

export const BEAM_LOAD_QUIZ_FAQS = [
  {
    question: 'How is the score calculated?',
    answer: 'Each of the five questions is worth one point when answered correctly.',
  },
] as const;
