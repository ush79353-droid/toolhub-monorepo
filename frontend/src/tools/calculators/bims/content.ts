import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BIMS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the BIMS?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const BIMS_FAQS = [
  {
    question: 'What is the score range for the BIMS?',
    answer:
      'A completed Brief Interview for Mental Status totals 0–15 points from word repetition, temporal orientation, and delayed recall. MDS uses code 99 when the interview cannot be completed.',
  },
  {
    question: 'Does the BIMS diagnose dementia?',
    answer:
      'No. The BIMS is a structured cognitive screening tool used in nursing home assessments (MDS 3.0). Interpretation requires clinical judgment and is not a dementia diagnosis.',
  },
] as const;