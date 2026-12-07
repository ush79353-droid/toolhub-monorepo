import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QUIZ_CAT_AGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Cat Age Quiz' },
  { id: 'topics', label: 'What This Quiz Covers' },
  { id: 'faq', label: 'FAQ' },
];

export const QUIZ_CAT_AGE_FAQS = [
  {
    question: 'When is a cat considered a senior?',
    answer: 'Around 11–13 years on the common life-stage chart used here.',
  },
  {
    question: 'How is the score calculated?',
    answer:
      'One point per correct answer after all five questions are answered (max 5/5).',
  },
] as const;
