import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CRICKET_CHIRP_THERMOMETER_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const CRICKET_CHIRP_THERMOMETER_FAQS = [
  {
    question: 'Which formula should I pick?',
    answer:
      'Basic and field cricket use Dolbear’s Tf=50+(N−40)/4. Snowy tree cricket and common true katydid use their own Omni equations.',
  },
  {
    question: 'Why count for 15 seconds?',
    answer:
      'The default rate is chirps per 15 seconds, scaled to chirps per minute (×4). You can also enter a full-minute count.',
  },
] as const;
