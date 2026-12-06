import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FENCE_MATERIAL_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Fence Material Estimate' },
  { id: 'formula', label: 'Posts, Pickets, Concrete' },
  { id: 'faq', label: 'FAQ' },
];

export const FENCE_MATERIAL_FAQS = [
  {
    question: 'How many pickets for a 100 ft fence?',
    answer:
      'With 5½″ pickets and 2½″ spacing you need 150 pickets; with 3½″ pickets and 2½″ spacing you need 200.',
  },
] as const;

