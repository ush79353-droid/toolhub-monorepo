import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BOWL_SEGMENT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Segmented Bowls' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const BOWL_SEGMENT_FAQS = [
  {
    question: 'What cutting angle for 9 segments?',
    answer: 'α = 180° / 9 = 20°.',
  },
  {
    question: 'Segment thickness for Ro=5 in, Tr=0.5 in, n=8?',
    answer:
      'Ri=4.5 in; Tₛ = 5 − cos(22.5°)×4.5 ≈ 0.843 in (Omni FAQ).',
  },
] as const;
