import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BRICK_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Brick Calculator Does' },
  { id: 'formula', label: 'How Bricks Are Counted' },
  { id: 'faq', label: 'FAQ' },
];

export const BRICK_FAQS = [
  {
    question: 'How many bricks per square meter?',
    answer:
      'With the default 200×100 mm face and 10 mm joints, each brick covers 0.0231 m², about 43 bricks/m² for a single wall before waste. Larger bricks need fewer units.',
  },
  {
    question: 'What does a double wall mean?',
    answer:
      'A double (two-stack) wall uses two brick layers, so this worksheet doubles the single-wall count. Cavity walls with brick on both leaves are treated the same way.',
  },
  {
    question: 'Should I order extra bricks?',
    answer:
      'Yes. Use the wastage percent for cuts and breakage. Confirm openings, corners, and bond pattern with a mason before ordering.',
  },
] as const;
