import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CELL_DOUBLING_TIME_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const CELL_DOUBLING_TIME_FAQS = [
  {
    question: 'What is a reference parameter?',
    answer:
      'N₀ and Nₜ can be cell count, concentration (e.g. cells/ml), or confluence — any quantity that grows exponentially.',
  },
  {
    question: 'How is doubling time related to growth rate?',
    answer:
      'r = ln(Nₜ/N₀)/t and Td = ln(2)/r. Enter any three of N₀, Nₜ, time, and rate (or Td instead of rate).',
  },
  {
    question: 'What if the culture shrinks?',
    answer:
      'Negative growth rate means decline. The tool reports no finite positive doubling time.',
  },
] as const;
