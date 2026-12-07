import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_BMI_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_BMI_FAQS = [
  {
    question: 'How is dog BMI calculated?',
    answer:
      'Omni uses BMI = (weight_kg ÷ 0.45) ÷ (height_cm ÷ 2.54), i.e. pounds ÷ inches at the shoulder.',
  },
  {
    question: 'Is this a diagnosis?',
    answer:
      'No. Compare with body condition scoring and ask a veterinarian — breed charts are screening aids only.',
  },
] as const;
