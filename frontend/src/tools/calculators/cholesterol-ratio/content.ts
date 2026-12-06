import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CHOL_RATIO_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Are Cholesterol Ratios?' },
  { id: 'formula', label: 'Formulas and Units' },
  { id: 'faq', label: 'FAQ' },
];

export const CHOL_RATIO_FAQS = [
  {
    question: 'How is the cholesterol / HDL ratio calculated?',
    answer:
      'Divide total cholesterol by HDL in the same units. Example: 274 / 61 ≈ 4.49 (educational FAQ fixture).',
  },
  {
    question: 'Why does TG/HDL change with the mmol/L checkbox?',
    answer:
      'Triglycerides and cholesterol use different mg→mmol factors (88.57 vs 38.67), so TG/HDL in mmol/L is not the same number as in mg/dL. TC/HDL and LDL/HDL are unchanged by a consistent unit conversion.',
  },
] as const;
