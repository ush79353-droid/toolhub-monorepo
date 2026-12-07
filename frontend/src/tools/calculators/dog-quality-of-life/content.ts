import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_QOL_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Scoring' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_QOL_FAQS = [
  {
    question: 'How is the score calculated?',
    answer:
      'Omni sums six factors scored 0–2 each (total 0–12). Bands: ≤5 low, 6–8 may need intervention, 9–12 good.',
  },
  {
    question: 'Does a low score mean euthanasia?',
    answer:
      'No. This is an educational screen only. End-of-life decisions belong with you and a veterinarian — never automate them.',
  },
] as const;
