import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FENCE_PICKET_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Many Pickets?' },
  { id: 'formula', label: 'Picket Count Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FENCE_PICKET_FAQS = [
  {
    question: 'How many pickets for a 200 ft fence?',
    answer:
      'With 5 in pickets and 1 in spacing: ceil(200×12 / 6) = 400 pickets.',
  },
] as const;
