import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HSI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Nicotine addiction' },
  {
    id: 'what-is-hsi',
    label: 'Heaviness of Smoking Index questionnaire - what is HSI?',
  },
  { id: 'interpretation', label: 'Heaviness of Smoking Index (HSI) interpretation' },
  { id: 'hsi-calc', label: 'HSI calculator' },
  { id: 'hsi-faq', label: 'Frequently Asked Questions' },
];

export const HSI_FAQS: readonly FAQItem[] = [
  {
    question: 'How is HSI scored?',
    answer:
      'Add the time-to-first-cigarette score (0–3) and cigarettes-per-day score (0–3) for a total of 0–6. Common bands: 0–1 low, 2–3 moderate, 4–6 high.',
  },
  {
    question: 'How does HSI relate to FTND?',
    answer:
      'HSI uses two items from the Fagerström Test for Nicotine Dependence.',
  },
];
