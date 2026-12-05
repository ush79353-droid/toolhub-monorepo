import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Glycemic Load?' },
  { id: 'formula', label: 'Formula' },
  { id: 'bands', label: 'GL Bands' },
  { id: 'faq', label: 'FAQ' },
];

export const GL_FAQS = [
  {
    question: 'How do I calculate glycemic load?',
    answer:
      'Multiply the food’s glycemic index by the grams of available carbohydrate in the portion, then divide by 100. Example: GI 80 × 7 g ÷ 100 = GL 5.6.',
  },
  {
    question: 'What is a low glycemic load?',
    answer:
      'Portion GL ≤ 10 is commonly described as low, 11–19 medium, and ≥ 20 high. Educational context only.',
  },
] as const;
