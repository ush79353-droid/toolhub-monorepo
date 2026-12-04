import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BEIGHTON_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Beighton Score?' },
  { id: 'maneuvers', label: 'The Nine Maneuvers' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'how-to', label: 'How to Use' },
  { id: 'faq', label: 'FAQ' },
];

export const BEIGHTON_FAQS = [
  {
    question: 'What is the maximum Beighton score?',
    answer:
      'Nine points: one for forward flexion with palms on the floor, plus one for each side of the four paired limb maneuvers.',
  },
  {
    question: 'Does a score ≥4 diagnose hypermobility syndrome?',
    answer:
      'No. A commonly cited adult screening cut-off is ≥4, but age-specific and criteria-set thresholds differ. This calculator does not diagnose hypermobility spectrum disorder or Ehlers–Danlos syndromes.',
  },
] as const;
