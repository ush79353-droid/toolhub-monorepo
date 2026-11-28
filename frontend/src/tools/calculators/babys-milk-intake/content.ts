import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BABYS_MILK_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: "Baby's Milk Intake Calculator" },
  { id: 'how', label: 'How to calculate milk intake' },
  { id: 'chart', label: 'Age-band chart' },
  { id: 'babys-milk-faq', label: 'Frequently Asked Questions' },
];

export const BABYS_MILK_FAQS: readonly FAQItem[] = [
  {
    question: 'Are the age-table factors per kilogram?',
    answer:
      'Yes. Each listed factor is mL per kg of body weight per day. Daily milk = factor × weight (kg).',
  },
  {
    question: 'Why might other sites show a different worked example?',
    answer:
      'Some public calculators publish a 2-month / 4 kg → 480 mL example that conflicts with their own 1–3 month row (150 × 4 = 600). This tool uses the published table factors.',
  },
  {
    question: 'Are answers stored?',
    answer: 'No. Share uses the public page URL only.',
  },
];
