import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BOX_FILL_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Box Fill Calculator Does' },
  { id: 'formula', label: 'How Fill Is Counted (NEC 2020)' },
  { id: 'faq', label: 'FAQ' },
];

export const BOX_FILL_FAQS = [
  {
    question: 'Do grounding conductors count?',
    answer:
      'Yes. Under NEC 2020, 1–4 equipment grounding conductors count as one volume allowance; each additional ground adds ¼ allowance based on the largest grounding conductor.',
  },
] as const;
