import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PEDIATRIC_GFR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What is GFR?' },
  { id: 'how', label: 'How to calculate GFR?' },
  { id: 'alarm', label: 'What levels of GFR are alarming?' },
  { id: 'pgfr-faq', label: 'FAQs' },
];

export const PEDIATRIC_GFR_FAQS: readonly FAQItem[] = [
  {
    question: 'What is bedside GFR for height 100 cm and SCr 1 mg/dL?',
    answer: '0.413 × 100 / 1 = 41.3 mL/min/1.73 m².',
  },
  {
    question: 'Is this the CKiD U25 equation?',
    answer:
      'No. This card is the age-free legacy bedside Schwartz and CKiD 2009 cystatin/combined formulas. U25 uses age-dependent κ coefficients.',
  },
];
