import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PEDIATRIC_TRANSFUSION_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'why', label: 'Why do I need a blood transfusion volume calculator?' },
  {
    id: 'values',
    label: 'Which values do I need to estimate the blood transfusion volume for children?',
  },
  { id: 'formula', label: 'What’s the formula for blood transfusion volume?' },
  { id: 'ptv-faq', label: 'FAQs' },
];

export const PEDIATRIC_TRANSFUSION_FAQS: readonly FAQItem[] = [
  {
    question: 'What does 10 kg, +1 g/dL, Hct 60% give?',
    answer: 'volume = 10 × 1 × 3 ÷ 0.60 = 50 mL.',
  },
  {
    question: 'Is hematocrit the child’s hematocrit?',
    answer:
      'No — enter the product (donor unit) hematocrit as a percent. The engine converts 60% to fraction 0.60.',
  },
];
