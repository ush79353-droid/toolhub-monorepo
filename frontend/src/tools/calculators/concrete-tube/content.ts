import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CONCRETE_TUBE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Concrete Tubes' },
  { id: 'formula', label: 'Volume' },
  { id: 'faq', label: 'FAQ' },
];

export const CONCRETE_TUBE_FAQS = [
  {
    question: 'Volume of a hollow tube?',
    answer:
      'V = π·h·(D_outer² − D_inner²)/4 per piece, then multiply by quantity.',
  },
] as const;
