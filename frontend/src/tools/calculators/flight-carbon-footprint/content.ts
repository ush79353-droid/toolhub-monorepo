import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FLIGHT_CARBON_FOOTPRINT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FLIGHT_CARBON_FOOTPRINT_FAQS = [
  {
    question: 'What is the yearly allowance?',
    answer:
      'Omni compares flight CO₂ with a 2,500 kg/year personal carbon allowance baseline.',
  },
  {
    question: 'Does this include contrails?',
    answer:
      'This Omni model is a simplified CO₂ estimate from flight hours and occupancy — not a full CO₂e radiative-forcing inventory.',
  },
] as const;
