import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ROOF_SHINGLE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Roof shingles' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const ROOF_SHINGLE_FAQS = [
  {
    question: 'How many shingles are in a bundle?',
    answer:
      'Typically 29 standard 12″×36″ shingles. Bundle coverage often ~33.3 ft²; this tool defaults to 2.3 m² per the task brief.',
  },
] as const;
