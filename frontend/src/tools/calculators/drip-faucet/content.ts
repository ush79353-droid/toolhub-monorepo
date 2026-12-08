import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DRIP_FAUCET_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DRIP_FAUCET_FAQS = [
  {
    question: 'How big is one drip?',
    answer: 'Omni assumes 0.25 mL (¼ mL) per drip.',
  },
  {
    question: 'What is a “bath” here?',
    answer: 'About 40 US gallons (151.4 L) — Omni’s comparison volume, not your tub.',
  },
] as const;
