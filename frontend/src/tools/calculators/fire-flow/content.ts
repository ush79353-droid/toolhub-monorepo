import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FIRE_FLOW_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Fire Flow' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const FIRE_FLOW_FAQS = [
  {
    question: 'NFA RFF for a 20×20 ft single-story building?',
    answer: 'About 133 GPM before involvement/exposure adjustments.',
  },
] as const;
