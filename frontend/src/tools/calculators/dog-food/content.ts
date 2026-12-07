import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_FOOD_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_FOOD_FAQS = [
  {
    question: 'What is RER vs total daily calories?',
    answer:
      'RER is resting energy (70×kg^0.75). Total daily calories multiply RER by a life-stage/activity factor.',
  },
  {
    question: 'How do cups per day work?',
    answer:
      'Optional feeding section: cups/day = total daily calories ÷ kcal printed on the food bag per cup.',
  },
] as const;
