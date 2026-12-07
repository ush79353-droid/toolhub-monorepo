import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_CHOCOLATE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_CHOCOLATE_FAQS = [
  {
    question: 'How is the dose calculated?',
    answer:
      'Total methylxanthines (mg) = concentration (mg/g) × grams eaten. Dose (mg/kg) = total ÷ dog weight.',
  },
  {
    question: 'What should I do if my dog ate chocolate?',
    answer:
      'Call a veterinarian or poison hotline right away. This tool is only an educational screen.',
  },
] as const;
