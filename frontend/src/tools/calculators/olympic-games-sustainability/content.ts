import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const OLYMPIC_GAMES_SUSTAINABILITY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const OLYMPIC_GAMES_SUSTAINABILITY_FAQS = [
  {
    question: 'What do the scores mean?',
    answer:
      'Each ecological, social, and economic dimension is scored 0–100. The total sustainability score is the published mean of those three dimensions for the selected Games.',
  },
  {
    question: 'Which Games ranked highest?',
    answer:
      'In this model, Salt Lake City 2002 leads (~71/100). Sochi 2014 ranks lowest (~24/100). Results are conceptual estimates, not audited impact audits.',
  },
] as const;
