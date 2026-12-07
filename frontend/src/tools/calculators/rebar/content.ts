import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const REBAR_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Rebar for a Slab?' },
  { id: 'formula', label: 'Grid, Length, and Pieces' },
  { id: 'faq', label: 'FAQ' },
];

export const REBAR_FAQS = [
  {
    question: 'How much rebar for a 6 m × 4 m slab at 40 cm spacing?',
    answer:
      'With 8 cm edge cover: grid 5.84 × 3.84 m, about 125.68 m total length, 21 stock bars of 6 m, and 252 PKR at 12 PKR each.',
  },
] as const;
