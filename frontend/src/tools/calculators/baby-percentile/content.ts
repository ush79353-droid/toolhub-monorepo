import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BABY_PERCENTILE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Baby Percentile Calculator' },
  { id: 'who-indicators', label: 'WHO Growth Indicators' },
  { id: 'who-lms', label: 'WHO LMS Method' },
  { id: 'age-range', label: 'Age Range' },
  { id: 'how-to-use', label: 'How to Use' },
  { id: 'baby-percentile-faq', label: 'Frequently Asked Questions' },
];

export const BABY_PERCENTILE_FAQS: readonly FAQItem[] = [
  {
    question: 'What does this calculator measure?',
    answer:
      'Optional weight-for-age, length/height-for-age, and head-circumference-for-age percentiles from WHO Child Growth Standards (0–24 completed months), sex-specific LMS tables, and the WHO ±3 SD tail adjustment.',
  },
  {
    question: 'How is the percentile calculated?',
    answer:
      'z = ((X/M)^L − 1)/(L×S) when L ≠ 0, or ln(X/M)/S when L = 0. Beyond |z| = 3, WHO’s restricted tail policy applies. Percentile = 100 × Φ(z), per the WHO computation notes.',
  },
  {
    question: 'What do the range labels mean?',
    answer:
      '“Between the 3rd and 97th percentiles” is the usual WHO reference band for age and sex. Values below the 3rd or above the 97th are flagged for educational context only — not a diagnosis.',
  },
  {
    question: 'Do I need all three measurements?',
    answer:
      'No. Enter only the measurements you have. Each filled field is scored independently against its own WHO standard.',
  },
  {
    question: 'Is personal data stored?',
    answer:
      'No. Inputs stay in your browser for this session. Share uses only the public page URL.',
  },
];