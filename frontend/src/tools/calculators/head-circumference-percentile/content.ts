import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HEAD_CIRCUMFERENCE_PERCENTILE_TOC_ITEMS: readonly TableOfContentsItem[] =
  [
    { id: 'introduction', label: 'Head Circumference Percentile Calculator' },
    { id: 'who-cdc-lms', label: 'WHO & CDC LMS' },
    { id: 'age-bounds', label: 'Age Coverage' },
    { id: 'how-to-use', label: 'How to Use' },
    { id: 'head-circumference-percentile-faq', label: 'Frequently Asked Questions' },
  ];

export const HEAD_CIRCUMFERENCE_PERCENTILE_FAQS: readonly FAQItem[] = [
  {
    question: 'What standards does this use?',
    answer:
      'WHO Child Growth Standards head-circumference-for-age (WHO2006 LMS, 0–60 months) for most ages. CDC HCAGEINF (birth–36 months) is used for ages above 24 through 36 months, matching common US reference practice after age two. Official WHO tables: https://www.who.int/tools/child-growth-standards/standards/head-circumference-for-age',
  },
  {
    question: 'How is the percentile calculated?',
    answer:
      'z = ((X/M)^L − 1)/(L×S) when L ≠ 0; otherwise ln(X/M)/S. WHO ages apply the WHO ±3 SD tail adjustment before Φ(z). Percentile = 100 × Φ(z).',
  },
  {
    question: 'Does the chart match the percentile source?',
    answer:
      'The growth chart curves are WHO 0–60 month reference bands; the numeric percentile follows WHO or CDC LMS depending on age, as described above.',
  },
  {
    question: 'Is this a medical diagnosis?',
    answer:
      'No. A single measurement and percentile do not diagnose microcephaly, macrocephaly, or other conditions. Trends over time and clinical assessment matter.',
  },
  {
    question: 'Is child data stored?',
    answer:
      'No. Age, sex, and measurements stay in your browser for this session. Share uses only the public page URL.',
  },
];