import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DECK_STAIN_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Deck Stain Calculator Does' },
  { id: 'formula', label: 'How Stain Volume Is Estimated' },
  { id: 'faq', label: 'FAQ' },
];

export const DECK_STAIN_FAQS = [
  {
    question: 'How much stain for a 20×20 ft deck?',
    answer:
      'About 2.29 US gallons for one coat at 175 ft²/gal (400 ÷ 175). Omni rounds that FAQ answer to about 2.25 gal.',
  },
  {
    question: 'How much does one gallon cover?',
    answer:
      'This worksheet defaults to 175 ft² per US gallon per coat. Change the coverage factor for your product label.',
  },
] as const;
