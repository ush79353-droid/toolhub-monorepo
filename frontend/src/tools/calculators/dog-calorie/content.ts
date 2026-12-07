import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_CALORIE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_CALORIE_FAQS = [
  {
    question: 'How are dog calories estimated?',
    answer:
      'Omni uses kcal/day = activity factor × weight_kg^0.75 (95–175 depending on activity).',
  },
  {
    question: 'How is food amount calculated?',
    answer:
      'Grams per day = (daily kcal × 100) ÷ energy density (kcal/100 g). Multiply by days for a bag estimate.',
  },
] as const;
