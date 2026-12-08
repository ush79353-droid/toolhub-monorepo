import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LIVESTOCK_FENCE_COST_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const LIVESTOCK_FENCE_COST_FAQS = [
  {
    question: 'How many posts do I need?',
    answer:
      'Omni uses floor(length ÷ spacing) + 1 total slots. Woven/barbed wood fences reserve fixed 8″ end posts (4 or 6 by type); the rest are 4″ line posts.',
  },
  {
    question: 'How are staples counted?',
    answer:
      'For woven wire, staples = posts × (floor(height_ft × 12 ÷ staple spacing inches) + 1). Metric height is converted to feet for that step.',
  },
  {
    question: 'Does PKR convert automatically?',
    answer:
      'No. Enter unit prices in PKR as shown; this tool does not apply currency conversion.',
  },
] as const;
