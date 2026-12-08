import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PROTEIN_CONCENTRATION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PROTEIN_CONCENTRATION_FAQS = [
  {
    question: 'What units does ε use?',
    answer:
      'Molar extinction coefficient in M⁻¹·cm⁻¹. Mass concentration is C = A/(ε·l)×MW×DF in mg/mL.',
  },
  {
    question: 'Why measure at 280 nm?',
    answer:
      'Aromatic residues (Trp, Tyr) absorb near 280 nm, so A280 is a common protein estimate.',
  },
] as const;
