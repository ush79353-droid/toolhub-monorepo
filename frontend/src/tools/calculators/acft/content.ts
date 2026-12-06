import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ACFT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is ACFT?' },
  { id: 'standards', label: 'MOS Standards' },
  { id: 'events', label: 'Events' },
  { id: 'faq', label: 'FAQ' },
];

export const ACFT_FAQS = [
  {
    question: 'Is ACFT still the Army test of record?',
    answer:
      'No. The Army Fitness Test (AFT) replaced ACFT effective 1 June 2025. This calculator is a historical educational tool for the prior ACFT MOS demand standards.',
  },
  {
    question: 'What do Heavy, Significant, and Moderate mean?',
    answer:
      'They are physical-demand categories for MOS jobs. Minimum points per event are 70 (Heavy), 65 (Significant), and 60 (Moderate). You must meet the minimum on every event to pass the category.',
  },
  {
    question: 'Does age or sex change the score?',
    answer:
      'Not on this historical MOS scale. Later ACFT 3.0 / AFT tables introduced age- and sex-normed scoring; those are out of scope for this screenshot-era MOS calculator.',
  },
] as const;
