import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HYDROELECTRIC_POWER_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const HYDROELECTRIC_POWER_FAQS = [
  {
    question: 'What is head?',
    answer:
      'For dam turbines, head is the vertical water drop (m) used in P = ηρgHQ.',
  },
  {
    question: 'Why is tariff in PKR?',
    answer:
      'The reference shows PKR/kWh. This tool keeps a fixed PKR tariff without FX conversion.',
  },
] as const;
