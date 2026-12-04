import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PPP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-calc', label: 'How to calculate price per pound' },
  { id: 'how-to-use', label: 'How to use cost per pound calculator' },
  { id: 'similar', label: 'Other similar tools' },
  { id: 'ppp-faq', label: 'Frequently Asked Questions' },
];

export const PPP_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the cost per pound?',
    answer:
      'Determine the total cost, convert the weight to pounds if needed, then divide: Price per pound = Total cost ÷ Weight in pounds.',
  },
  {
    question: 'What is the per-pound cost for a 60 lb item priced at $40?',
    answer:
      '40 ÷ 60 ≈ 0.6666667. The cost per pound is approximately $0.67.',
  },
  {
    question: 'What does price per pound mean?',
    answer:
      'It is the cost of one avoirdupois pound of a product—useful for comparing packages of different sizes.',
  },
  {
    question: 'Why compare price per pound?',
    answer:
      'Unit pricing helps shoppers spot better value when total package prices and sizes differ.',
  },
  {
    question: 'How many ounces are in a pound?',
    answer: 'There are 16 avoirdupois ounces in one pound.',
  },
  {
    question: 'Can I calculate price per pound using ounces?',
    answer:
      'Yes. Select oz as the unit; the calculator converts ounces to pounds (÷ 16) before dividing.',
  },
  {
    question: 'Can I use grams or kilograms?',
    answer:
      'Yes. Supported units include lb, oz, g, kg, and mg. All convert to pounds for comparison.',
  },
  {
    question: 'Can I compare products with different weights?',
    answer:
      'Yes. Compare their prices per pound after converting both weights to pounds—not their total prices alone.',
  },
  {
    question: 'Is price per pound the same as price per fluid ounce?',
    answer:
      'No. Pounds measure weight. Fluid ounces measure volume. This calculator does not convert fluid ounces.',
  },
];
