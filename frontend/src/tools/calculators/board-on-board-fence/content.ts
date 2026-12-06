import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BOARD_ON_BOARD_FENCE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Board-on-Board vs Conventional' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const BOARD_ON_BOARD_FENCE_FAQS = [
  {
    question: 'How many pickets per 8-foot section?',
    answer:
      'With 5½ in pickets and 1½ in overlap you need 24 pickets per 8 ft section. With 3½ in pickets and 1 in overlap you need 38.',
  },
  {
    question: 'What overlap should I use?',
    answer:
      'Omni recommends about 24% of picket width (roughly twice expected worst-case width shrinkage).',
  },
] as const;
