import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VEGAN_FOOTPRINT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const VEGAN_FOOTPRINT_FAQS = [
  {
    question: 'Where do the daily factors come from?',
    answer:
      'Omni’s published per-day avoided impacts (animals, water, grain, forest, CO₂), shown here in metric units.',
  },
  {
    question: 'Is one animal life counted per day?',
    answer:
      'Yes in this model: animal lives = days vegan. Treat it as an illustrative average, not a census of specific animals.',
  },
] as const;
