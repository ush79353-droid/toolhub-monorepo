import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FIRE_GLASS_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Fire Glass Do You Need?' },
  { id: 'formula', label: 'Volume and Weight Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FIRE_GLASS_FAQS = [
  {
    question: 'What density should I use?',
    answer:
      'Reflective fire glass defaults to 1.4597 g/cm³ and recycled to 1.445 g/cm³ (Omni). Choose custom density when your supplier lists a different bulk density.',
  },
  {
    question: 'Can I mix fire glass with lava rock?',
    answer:
      'Yes. Many installs put lava rock below and fire glass on top (often with mesh between layers) to reduce cost while keeping the reflective look.',
  },
] as const;
