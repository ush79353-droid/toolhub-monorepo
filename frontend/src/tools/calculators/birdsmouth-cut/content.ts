import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BIRDSMOUTH_CUT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Birdsmouth Cut' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const BIRDSMOUTH_CUT_FAQS = [
  {
    question: 'What heel cut depth for a 4-inch seat at 25° pitch?',
    answer: 'cₕ = 4 × tan(25°) ≈ 1.865 inches.',
  },
] as const;
