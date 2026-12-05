import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is GI?' },
  { id: 'bands', label: 'Low / Mid / High' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const GI_FAQS = [
  {
    question: 'Is this list every food in the International Tables?',
    answer:
      'No. It is a curated educational subset of common reference foods. For clinical or research use, consult the full 2021 International Tables of Glycemic Index and Glycemic Load Values.',
  },
  {
    question: 'Does serving size change GI?',
    answer:
      'GI is a property of the food (relative to glucose). Serving size changes glycemic load (GL), not the GI value itself.',
  },
] as const;
