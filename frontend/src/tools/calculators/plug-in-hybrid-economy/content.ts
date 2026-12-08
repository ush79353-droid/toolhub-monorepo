import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PLUG_IN_HYBRID_ECONOMY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PLUG_IN_HYBRID_ECONOMY_FAQS = [
  {
    question: 'How is distance split between battery and gas?',
    answer:
      'Short trips (≤ battery range) count fully on electricity. Each long trip uses one full battery range on electricity; the remainder is gasoline.',
  },
  {
    question: 'Why is consumption shown as kWh/100 mi?',
    answer:
      'That matches Omni’s published PHEV table unit. Distances and fuel economy in this tool use km and L/100 km; costs use PKR.',
  },
] as const;
