import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CAT_CALORIE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Energy math' },
  { id: 'faq', label: 'FAQ' },
];

export const CAT_CALORIE_FAQS = [
  {
    question: 'What is resting energy?',
    answer:
      'RER ≈ 70 × (body weight in kg)^0.75 — a common veterinary teaching estimate of basal needs.',
  },
  {
    question: 'Why do neutered cats use a lower factor?',
    answer:
      'On the Omni table, neutered adults use ×1.6 versus ×1.8 for intact adults; always confirm with a vet.',
  },
] as const;
