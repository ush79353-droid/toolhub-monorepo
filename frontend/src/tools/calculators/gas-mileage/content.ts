import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GAS_MILEAGE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gm-improve', label: 'How to Improve Gas Mileage?' },
  { id: 'gm-faq', label: 'FAQs' },
];

export const GAS_MILEAGE_FAQS: readonly FAQItem[] = [
  {
    question: 'How is gas mileage calculated?',
    answer:
      'Distance = current − previous odometer. US MPG = miles ÷ US gallons. Metric L/100km = (liters ÷ km) × 100.',
  },
  {
    question: 'Example: 300 miles on 10 US gallons?',
    answer: '30 MPG.',
  },
  {
    question: 'Example: 600 km on 50 liters?',
    answer: '8.333 L/100km.',
  },
  {
    question: 'Is fuel price required?',
    answer:
      'No. Price is optional; when entered, total fuel cost and cost per distance are shown.',
  },
];
