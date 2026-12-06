import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HEAT_LOSS_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Compute Heat Loss' },
  { id: 'formula', label: 'U-Value Transmission Model' },
  { id: 'faq', label: 'FAQ' },
];

export const HEAT_LOSS_FAQS = [
  {
    question: 'What does the heat loss figure in W/K mean?',
    answer:
      'It is the transmission heat-loss coefficient H = Σ(U·A). Multiply by the indoor–outdoor temperature difference to get heater power in watts.',
  },
] as const;
