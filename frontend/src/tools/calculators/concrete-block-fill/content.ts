import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CONCRETE_BLOCK_FILL_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Block Core Fill' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const CONCRETE_BLOCK_FILL_FAQS = [
  {
    question: 'How much fill for a 3.0×2.4 m wall of 20×40 cm blocks?',
    answer:
      '90 blocks. With the tool defaults (2 webs, 20 cm thick), core ≈ 9,186 cm³ → fill ≈ 0.827 m³ before waste.',
  },
] as const;
