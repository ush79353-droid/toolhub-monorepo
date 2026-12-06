import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CHICKEN_COOP_SIZE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Coop Size Calculator Does' },
  { id: 'formula', label: 'Recommended Space per Chicken' },
  { id: 'faq', label: 'FAQ' },
];

export const CHICKEN_COOP_SIZE_FAQS = [
  {
    question: 'What size coop for 10 regular chickens?',
    answer:
      'About 100 ft² if they stay in the coop most of the day, 40 ft² with a daytime run, or 30 ft² if they free-range in a yard (Omni recommendations).',
  },
  {
    question: 'Does this include run area?',
    answer:
      'No. The result is minimum coop floor area only. Provide generous run or yard space separately.',
  },
] as const;
