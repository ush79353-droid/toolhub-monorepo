import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SPINDLE_SPEED_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Spindle Speed' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const SPINDLE_SPEED_FAQS = [
  {
    question: 'What units does Nₛ use?',
    answer:
      'With cutting speed in m/min and diameter in mm, Nₛ = 1000·V/(π·D) gives revolutions per minute.',
  },
] as const;
