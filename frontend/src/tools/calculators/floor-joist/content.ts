import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FLOOR_JOIST_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Floor Joist Calculator Does' },
  { id: 'formula', label: 'Count, Cost, and Span Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const FLOOR_JOIST_FAQS = [
  {
    question: 'Is the span result code-approved?',
    answer:
      'No. Span mode uses a deflection-only estimate with AWC 2021 modulus values. Strength checks, shear, bearing, and local code tables may govern. Use a qualified designer for real framing.',
  },
] as const;
