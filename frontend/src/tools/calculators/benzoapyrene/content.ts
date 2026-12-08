import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BENZOAPYRENE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const BENZOAPYRENE_FAQS = [
  {
    question: 'What do the EU and WHO notes mean?',
    answer:
      'EU ambient guidance often references 1 ng/m³ B[a]P; WHO discusses ~0.12 ng/m³ for a very low additional lifetime lung-cancer risk. This tool only compares concentrations.',
  },
  {
    question: 'Is cigarette equivalence a safety claim?',
    answer:
      'No. It is an Omni-style mass comparison only and must not be read as a safe exposure level.',
  },
] as const;
