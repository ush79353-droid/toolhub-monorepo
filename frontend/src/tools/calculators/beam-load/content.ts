import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BEAM_LOAD_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Beam Load Calculator Does' },
  { id: 'formula', label: 'How Reactions Are Calculated' },
  { id: 'faq', label: 'FAQ' },
];

export const BEAM_LOAD_FAQS = [
  {
    question: 'How are RA and RB found?',
    answer:
      'Take moments about A: RB = Σ(Fi × xi) / L. Vertical equilibrium: RA = ΣFi − RB. Negative Fi means an upward force.',
  },
] as const;
