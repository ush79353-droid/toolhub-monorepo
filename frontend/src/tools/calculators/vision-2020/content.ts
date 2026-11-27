import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VISION_2020_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: '20/20 Vision Calculator for 2020' },
  { id: 'what-2020', label: '20/20 vision? What does that even mean?' },
  { id: 'how-to', label: 'Use of the calculator - a short guide' },
  { id: 'limits', label: 'Limits' },
  { id: 'vision-2020-faq', label: 'Frequently Asked Questions' },
];

export const VISION_2020_FAQS: readonly FAQItem[] = [
  {
    question: 'Does this calculator measure my visual acuity?',
    answer:
      'No. The Snellen chart on the page is explanatory only. This tool estimates lifestyle-related risk of visual impairment from diet, activity, smoking, and heavy alcohol patterns based on the CONSTANCES cohort — it is not an eye exam.',
  },
  {
    question: 'What does the SCORE mean?',
    answer:
      'SCORE counts unhealthy behaviours: low/intermediate Mediterranean-style diet (sum < 31.5), sedentary activity (combined score < 3), heavy smoking (≥20 pack-years), and sex-specific heavy alcohol. 0 means risk not increased in that model; any positive count is labeled increased risk.',
  },
  {
    question: 'Are my answers stored?',
    answer: 'No. Share uses the public page URL only.',
  },
];
