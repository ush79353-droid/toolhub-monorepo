import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NAFLD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is NFS?' },
  { id: 'formula', label: 'Formula' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const NAFLD_FAQS = [
  {
    question: 'How is the NAFLD fibrosis score calculated?',
    answer:
      'NFS = −1.675 + 0.037×age + 0.094×BMI + 1.13×(IFG/diabetes) + 0.99×(AST/ALT) − 0.013×platelets(×10⁹/L) − 0.66×albumin(g/dL), per Angulo et al. 2007.',
  },
  {
    question: 'What do the score bands mean?',
    answer:
      'Scores < −1.455 suggest low probability of advanced fibrosis; −1.455 to 0.676 are indeterminate; > 0.676 suggest high probability. Bands are cohort-specific and not a fibrosis-stage diagnosis.',
  },
  {
    question: 'Is NAFLD the same as MASLD?',
    answer:
      'Metabolic dysfunction–associated steatotic liver disease (MASLD) is the newer nomenclature. This calculator keeps the historical NFS/NAFLD title to match the reference tool while noting the terminology shift.',
  },
] as const;
