import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HOOP_HOUSE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is a Hoop House?' },
  { id: 'formula', label: 'Surface Area and Heat Loss' },
  { id: 'faq', label: 'FAQ' },
];

export const HOOP_HOUSE_FAQS = [
  {
    question: 'How is conductive heat loss calculated?',
    answer:
      'Omni multiplies cover surface area by the material heat-loss coefficient U and the inside–outside temperature difference: Q = U × A × ΔT.',
  },
] as const;
