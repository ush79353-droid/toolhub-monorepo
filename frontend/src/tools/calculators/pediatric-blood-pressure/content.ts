import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PEDIATRIC_BLOOD_PRESSURE_TOC_ITEMS: readonly TableOfContentsItem[] =
  [
    { id: 'what', label: 'What is normal blood pressure for a child?' },
    { id: 'how', label: 'How to use the pediatric blood pressure calculator' },
    { id: 'method', label: 'How to calculate pediatric blood pressure' },
    { id: 'pbp-faq', label: 'FAQs' },
  ];

export const PEDIATRIC_BLOOD_PRESSURE_FAQS: readonly FAQItem[] = [
  {
    question: 'What ages does this calculator cover?',
    answer:
      'AAP 2017 BP tables cover ages 1 through 17 years (12–204 months). Infants under 12 months are out of range for this reference.',
  },
  {
    question: 'How is height used?',
    answer:
      'Height is converted to a CDC 2000 percentile, then matched to the nearest AAP height column (5th, 10th, 25th, 50th, 75th, 90th, or 95th).',
  },
  {
    question: 'Do adolescents use different rules?',
    answer:
      'Yes. From age 13 years, AAP category cutoffs use fixed adult-style thresholds (120/80, 130/80, 140/90) while percentiles are still shown for reference.',
  },
];
