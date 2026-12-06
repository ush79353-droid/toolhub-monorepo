import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PIPE_WEIGHT_QUIZ_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'About This Quiz' },
  { id: 'faq', label: 'FAQ' },
];

export const PIPE_WEIGHT_QUIZ_FAQS = [
  {
    question: 'How is the score calculated?',
    answer:
      'One point per correct answer. The final score out of 7 appears only after every question is answered.',
  },
] as const;
