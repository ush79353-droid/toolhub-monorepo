import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ROOF_PITCH_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Roof pitch' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const ROOF_PITCH_FAQS = [
  {
    question: 'What is a 4/12 roof pitch?',
    answer:
      'Rise 4 for every 12 of run (~18.43°). Common conventional asphalt-shingle slope.',
  },
] as const;
