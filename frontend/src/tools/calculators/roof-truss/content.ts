import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ROOF_TRUSS_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Roof truss' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const ROOF_TRUSS_FAQS = [
  {
    question: 'How many trusses for a 40 ft roof?',
    answer:
      'At 24″ OC, Omni’s formula gives 21 trusses: ((40×12)/24)+1.',
  },
] as const;
