import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FIB4_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is FIB-4?' },
  { id: 'formula', label: 'Formulas' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const FIB4_FAQS = [
  {
    question: 'How is FIB-4 calculated?',
    answer:
      'FIB-4 = (age in years × AST) ÷ (platelet count in ×10⁹/L × square root of ALT).',
  },
  {
    question: 'Why is APRI shown too?',
    answer:
      'The reference tool also reports APRI using AST ULN 40 U/L and the standard ×100 formula. It remains an educational companion index, not a diagnosis.',
  },
] as const;
