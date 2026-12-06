import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LILLE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Lille Score?' },
  { id: 'formula', label: 'Formula' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const LILLE_FAQS = [
  {
    question: 'How is the Lille score calculated?',
    answer:
      'Louvet et al. (2007) define a linear predictor R from age, day-0 albumin (g/L), day-0 and day-7 bilirubin (µmol/L), renal insufficiency (creatinine >1.3 mg/dL), and PT (seconds). The Lille score is exp(−R)/(1+exp(−R)), ranging from 0 to 1.',
  },
  {
    question: 'What does a score of 0.45 mean?',
    answer:
      'In the derivation cohort of severe alcohol-associated hepatitis treated with corticosteroids, scores ≥0.45 are commonly discussed as predicting poorer response/survival. This educational tool does not recommend stopping or continuing steroids.',
  },
  {
    question: 'Who is the Lille model for?',
    answer:
      'It was derived for severe alcohol-associated hepatitis in patients treated with corticosteroids, using bilirubin change from day 0 to day 7. It is not a general liver-disease score.',
  },
] as const;
