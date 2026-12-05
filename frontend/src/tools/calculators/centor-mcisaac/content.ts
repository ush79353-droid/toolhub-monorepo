import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CENTOR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the McIsaac Score?' },
  { id: 'scoring', label: 'How Scoring Works' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const CENTOR_FAQS = [
  {
    question: 'What is the score range?',
    answer:
      '−1 to 5 points: four clinical criteria (+1 each when present, including absence of cough) plus an age adjustment (+1 / 0 / −1).',
  },
  {
    question: 'Does a high score mean I should take antibiotics?',
    answer:
      'No. This is an educational prediction rule only. It does not prescribe antibiotics or replace clinical assessment and testing.',
  },
] as const;
