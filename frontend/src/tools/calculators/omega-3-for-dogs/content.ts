import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const OMEGA3_FOR_DOGS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const OMEGA3_FOR_DOGS_FAQS = [
  {
    question: 'Why use kg^0.75?',
    answer:
      'Omni scales dose by metabolic body weight (BW^0.75), not linear kg, matching NRC-style allowances.',
  },
  {
    question: 'Is the dose EPA+DHA?',
    answer:
      'Treat the mg figure as the calculator’s omega-3 allowance (Omni purpose table). Confirm product EPA+DHA labeling with a veterinarian.',
  },
] as const;
