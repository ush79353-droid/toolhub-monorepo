import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CHARLSON_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the CCI?' },
  { id: 'scoring', label: 'Scoring & age adjustment' },
  { id: 'survival', label: '10-year survival formula' },
  { id: 'faq', label: 'FAQ' },
];

export const CHARLSON_FAQS = [
  {
    question: 'What is a good Charlson Comorbidity Index score?',
    answer:
      'Lower totals reflect fewer weighted comorbidities and (when age ≥50) less age adjustment. The index is meant for research and risk adjustment — not as a single “good” or “bad” label for an individual.',
  },
  {
    question: 'Can I use the 10-year survival percentage as my prognosis?',
    answer:
      'No. The survival formula comes from Charlson’s original cohort work and describes population averages. Modern care, differing CCI versions, and individual factors are not captured here.',
  },
] as const;