import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WASTEWATER_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const WASTEWATER_FAQS = [
  {
    question: 'What units does this use?',
    answer:
      'Metric mass balance: concentrations in g/L, flows in m³/day, volumes in m³, loads in kg/day.',
  },
  {
    question: 'How is F/M related to MLVSS?',
    answer:
      'F/M = BOD (or COD) load ÷ MLVSS mass; MLVSS concentration = mass ÷ aeration volume.',
  },
] as const;
