import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FLOORING_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Flooring Do I Need?' },
  { id: 'cost', label: 'How to Estimate Flooring Cost' },
  { id: 'faq', label: 'FAQ' },
];

export const FLOORING_FAQS = [
  {
    question: 'How much waste should I add?',
    answer:
      'Omni recommends about 5–10% extra for cuts and matching. This calculator defaults to 5%.',
  },
  {
    question: 'Does the PKR price convert currencies?',
    answer:
      'No. PKR/m² is a denomination label only. Enter the unit price already in PKR.',
  },
] as const;
