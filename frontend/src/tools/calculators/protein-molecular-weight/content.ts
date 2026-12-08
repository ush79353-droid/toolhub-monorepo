import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PROTEIN_MW_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PROTEIN_MW_FAQS = [
  {
    question: 'Why subtract water?',
    answer:
      'Each peptide bond releases one H₂O (18.01 Da in Omni). One residue needs no subtraction.',
  },
  {
    question: 'How many residues can I enter?',
    answer: 'Up to 20 amino acids in sequence order.',
  },
] as const;
