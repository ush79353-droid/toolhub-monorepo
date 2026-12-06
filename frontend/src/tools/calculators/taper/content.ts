import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TAPER_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Taper Geometry' },
  { id: 'formula', label: 'Ratio and Angle' },
  { id: 'faq', label: 'FAQ' },
];

export const TAPER_FAQS = [
  {
    question: 'Is θ the included angle?',
    answer:
      'No. This calculator uses the half-angle between the centerline and the taper face. The included angle is 2θ.',
  },
] as const;
