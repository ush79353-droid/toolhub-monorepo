import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WOOD_BEAM_SPAN_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Wood beam span' },
  { id: 'formula', label: 'Checks' },
  { id: 'faq', label: 'FAQ' },
];

export const WOOD_BEAM_SPAN_FAQS = [
  {
    question: 'Is this a code-approved design?',
    answer:
      'No. It is an educational check using Omni/AWC NDS formulas and a subset of Table 4A values. Hire a licensed engineer for construction.',
  },
] as const;
