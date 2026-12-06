import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BRADEN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Braden Scale?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const BRADEN_FAQS = [
  {
    question: 'What is the Braden score range?',
    answer:
      'Totals run from 6 to 23. Five subscales score 1–4; friction and shear scores 1–3. Higher totals generally indicate lower pressure-injury risk on this scale.',
  },
  {
    question: 'Does the Braden Scale diagnose pressure injury?',
    answer:
      'No. It is a structured nursing risk-assessment tool. Prevention planning requires clinical judgment, skin inspection, and unit protocols — not this calculator alone.',
  },
] as const;