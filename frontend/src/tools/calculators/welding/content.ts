import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WELDING_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Weld strength' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const WELDING_FAQS = [
  {
    question: 'How strong is a 100 mm × 5 mm single fillet at 70 MPa?',
    answer: 'P = 0.707 × 5 × 70 × 100 ≈ 24.745 kN.',
  },
] as const;
