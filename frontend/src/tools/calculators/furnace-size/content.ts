import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FURNACE_SIZE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Size Furnace Do You Need?' },
  { id: 'formula', label: 'BTU Capacity Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FURNACE_SIZE_FAQS = [
  {
    question: 'Is this a Manual J calculation?',
    answer:
      'No. This is Omni’s educational BTU/ft² climate-zone estimate with insulation and sunlight factors — not a certified Manual J load.',
  },
  {
    question: 'How does efficiency affect the result?',
    answer:
      'Omni multiplies the capacity by efficiency as a fraction (default 100%). Enter the AFUE of the furnace you are considering.',
  },
] as const;
