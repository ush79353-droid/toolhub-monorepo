import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QUIZ_STONE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Building Stone Quiz' },
  { id: 'topics', label: 'What This Quiz Covers' },
  { id: 'faq', label: 'FAQ' },
];

export const QUIZ_STONE_FAQS = [
  {
    question: 'What volume is a 4 × 2 × 0.5 in rectangular stone?',
    answer: '4 × 2 × 0.5 = 4 cubic inches.',
  },
] as const;
