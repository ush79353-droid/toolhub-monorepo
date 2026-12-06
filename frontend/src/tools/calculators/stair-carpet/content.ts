import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const STAIR_CARPET_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Stair Carpet' },
  { id: 'formula', label: 'Length Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const STAIR_CARPET_FAQS = [
  {
    question: 'How does nosing change the length?',
    answer:
      'With overhanging nosings, each riser path uses V = rise − thickness + exposed nosing perimeter (rounded, rectangular, or triangular), then multiplies by the number of steps.',
  },
] as const;
