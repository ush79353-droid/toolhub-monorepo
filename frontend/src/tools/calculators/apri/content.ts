import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const APRI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is APRI?' },
  { id: 'formula', label: 'Formula' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const APRI_FAQS = [
  {
    question: 'How is the APRI score calculated?',
    answer:
      'APRI = ((AST level ÷ AST upper limit of normal) ÷ platelet count in ×10⁹/L) × 100. Use the AST ULN from the same laboratory that reported the AST.',
  },
  {
    question: 'What do APRI thresholds mean?',
    answer:
      'Commonly cited HCV meta-analysis cutoffs include ~0.7 for significant fibrosis and ~1.0 for severe fibrosis; cirrhosis discussions often cite higher cutoffs such as 2.0 with trade-offs in sensitivity and specificity. Thresholds are population- and endpoint-specific and are not a diagnosis.',
  },
  {
    question: 'Is APRI a substitute for liver biopsy?',
    answer:
      'No. APRI is a noninvasive educational risk index. Clinical decisions require a qualified clinician and appropriate confirmatory evaluation.',
  },
] as const;
