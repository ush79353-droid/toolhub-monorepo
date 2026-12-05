import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EPWORTH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Epworth Scale?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'interpretation', label: 'Interpretation Bands' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const EPWORTH_FAQS = [
  {
    question: 'What is a normal Epworth score?',
    answer:
      'Totals of 0–10 are commonly described as within the normal daytime-sleepiness range (0–5 lower normal; 6–10 higher normal). Scores above 10 suggest excessive daytime sleepiness that may warrant clinical review. This tool does not diagnose sleep disorders.',
  },
  {
    question: 'Is this the pediatric Epworth scale?',
    answer:
      'No. This calculator is the adult eight-item ESS. A separate pediatric instrument exists for children and adolescents.',
  },
] as const;
