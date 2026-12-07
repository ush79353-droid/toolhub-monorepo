import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_SIZE_QUIZ_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_SIZE_QUIZ_FAQS = [
  {
    question: 'How is the score calculated?',
    answer:
      'Each correct answer adds 1 point. You need all five answers before the score (x/5) appears.',
  },
  {
    question: 'Where do the answers come from?',
    answer:
      'The answer key matches Omni’s Dog Size Quiz (growth formula, zoomies, chocolate dose, growth plates, dosing by weight).',
  },
] as const;
