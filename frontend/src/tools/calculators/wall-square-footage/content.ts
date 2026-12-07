import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WALL_SQUARE_FOOTAGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Wall Square Footage' },
  { id: 'formula', label: 'Perimeter × Height − Openings' },
  { id: 'faq', label: 'FAQ' },
];

export const WALL_SQUARE_FOOTAGE_FAQS = [
  {
    question: 'How do I calculate wall square footage?',
    answer:
      'Add wall lengths (or use 2(L1+L2) for a rectangle), multiply by ceiling height, then subtract door and window areas.',
  },
] as const;
