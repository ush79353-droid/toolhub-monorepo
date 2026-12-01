import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FAGERSTROM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'introduction',
    label: 'What is the Fagerstrom Test for Nicotine Dependence (FTND)?',
  },
  { id: 'scoring', label: 'Fagerstrom Test for Nicotine Dependence - scoring' },
  {
    id: 'how-to-use',
    label: 'How to use Fagerstrom Test for Nicotine Dependence Calculator?',
  },
  { id: 'fagerstrom-faq', label: 'Frequently Asked Questions' },
];

export const FAGERSTROM_FAQS: readonly FAQItem[] = [
  {
    question: 'What does the FTND total score mean?',
    answer:
      'Scores range from 0–10. Common bands: 0–2 very low, 3–4 low, 5 medium, 6–7 high, 8–10 very high physical dependence. It is a screening aid, not a diagnosis.',
  },
  {
    question: 'How is this related to the HSI?',
    answer:
      'The Heaviness of Smoking Index uses two FTND items (time to first cigarette and cigarettes per day). This calculator scores the full six-item FTND.',
  },
];
