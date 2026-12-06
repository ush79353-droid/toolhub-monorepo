import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AST_ALT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Are AST and ALT?' },
  { id: 'formula', label: 'How to Calculate' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const AST_ALT_FAQS = [
  {
    question: 'How is the AST/ALT ratio calculated?',
    answer: 'Divide the AST activity by the ALT activity (same units): ratio = AST ÷ ALT.',
  },
  {
    question: 'What does a high AST/ALT ratio mean?',
    answer:
      'Teaching associations include ratio >2 in alcoholic hepatitis contexts and ratio >1 with fibrosis/cirrhosis risk in some chronic viral hepatitis literature. These are not diagnoses by themselves.',
  },
] as const;
