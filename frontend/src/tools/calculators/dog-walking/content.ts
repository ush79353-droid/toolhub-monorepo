import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_WALKING_TOC: readonly TableOfContentsItem[] = [
  { id: 'benefits', label: 'Health Benefits of Dog Walking' },
  { id: 'formula', label: 'Calorie Formula and MET Values' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_WALKING_FAQS = [
  {
    question: 'How are calories from dog walking estimated?',
    answer:
      'Walk and play use gross kcal = MET × 3.5 × body weight (kg) × minutes ÷ 200, with walking METs from the 2011 Compendium (3.0 leisurely, 4.3 brisk). Day, week, month, and year totals assume one session per day.',
  },
  {
    question: 'Why do I need my weight?',
    answer:
      'Heavier people burn more energy at the same pace and duration. The MET formula scales linearly with mass in kilograms.',
  },
  {
    question: 'Does this replace medical or fitness advice?',
    answer:
      'No. MET estimates vary with terrain, stops, fitness, and weather. Use results for education and motivation, not diagnosis or treatment.',
  },
] as const;