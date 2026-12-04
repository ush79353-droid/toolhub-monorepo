import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PESS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is ESS-CHAD?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const PESS_FAQS = [
  {
    question: 'How is this different from the adult Epworth scale?',
    answer:
      'ESS-CHAD uses child/adolescent situations (classroom, videos, eating a meal) instead of adult items such as driving or alcohol with lunch. Totals still range 0–24.',
  },
  {
    question: 'Does a high score diagnose a sleep disorder?',
    answer:
      'No. This is an educational screening questionnaire. Persistent daytime sleepiness in children needs clinical evaluation.',
  },
] as const;
