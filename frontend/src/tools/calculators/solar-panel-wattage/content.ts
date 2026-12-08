import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOLAR_PANEL_WATTAGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SOLAR_PANEL_WATTAGE_FAQS = [
  {
    question: 'How is wattage calculated?',
    answer:
      'Required kW = (annual kWh ÷ 365 ÷ peak sun hours) × (bill offset% ÷ environmental factor%).',
  },
  {
    question: 'Is this the same as the Solar Panel Calculator?',
    answer:
      'It uses the same Omni array-size equation, without panel count or roof-area sizing.',
  },
] as const;
