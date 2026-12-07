import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_ONION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Thresholds' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_ONION_FAQS = [
  {
    question: 'How are the thresholds calculated?',
    answer:
      'Omni uses toxic ≈ weight_kg × 2.5 g (about 0.25% of body weight) and serious ≈ weight_kg × 5 g (about 0.5%).',
  },
  {
    question: 'Do garlic and chives count?',
    answer:
      'Yes — onions share allium toxins with garlic, chives, and leeks. Treat any ingestion seriously and call a veterinarian.',
  },
] as const;
