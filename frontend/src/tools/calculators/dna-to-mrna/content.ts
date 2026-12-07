import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DNA_TO_MRNA_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Pairing rules' },
  { id: 'faq', label: 'FAQ' },
];

export const DNA_TO_MRNA_FAQS = [
  {
    question: 'How is DNA converted to mRNA?',
    answer:
      'Using template pairing: A→U, T→A, C→G, G→C. Spaces are ignored; only A/C/G/T count.',
  },
  {
    question: 'How is protein shown?',
    answer:
      'mRNA is read in non-overlapping triplets (frame 1) with the standard genetic code until a STOP codon.',
  },
] as const;
