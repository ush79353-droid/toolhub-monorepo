import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CO2_GROW_ROOM_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const CO2_GROW_ROOM_FAQS = [
  {
    question: 'What CO₂ level is typical for enrichment?',
    answer:
      'Omni cites about 1200–1500 ppm for plant growth when light and nutrients are sufficient. Ambient air is roughly 420 ppm.',
  },
  {
    question: 'Is enriched CO₂ safe for people?',
    answer:
      'No — leave the room or keep levels low while occupied. Omni notes discomfort can appear below occupational ceilings; never treat this tool as a safety monitor.',
  },
] as const;
