import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MADDREY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Maddrey DF?' },
  { id: 'formula', label: 'Formula' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const MADDREY_FAQS = [
  {
    question: 'How is Maddrey’s discriminant function calculated?',
    answer:
      'MDF = 4.6 × (patient prothrombin time in seconds − control PT in seconds) + total bilirubin in mg/dL. Bilirubin entered in µmol/L is converted (÷ 17.1) before the formula.',
  },
  {
    question: 'What does an MDF above 32 mean?',
    answer:
      'Historical alcohol-associated hepatitis literature commonly discusses MDF > 32 as a poor-prognosis / severe-disease threshold. This educational tool does not prescribe steroids, transplant, or any treatment.',
  },
  {
    question: 'Is Maddrey DF a diagnosis?',
    answer:
      'No. It is a prognostic index used in the context of severe alcohol-associated hepatitis and clinical assessment by a qualified clinician.',
  },
] as const;
