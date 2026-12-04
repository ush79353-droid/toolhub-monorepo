import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PPO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-calc', label: 'How to calculate the cost per oz' },
  { id: 'how-it-works', label: 'How the cost per ounce calculator works' },
  { id: 'similar', label: 'Other related tools' },
  { id: 'ppo-faq', label: 'Frequently Asked Questions' },
];

export const PPO_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate price per ounce?',
    answer:
      'Note the total cost, convert the weight to ounces if needed, then divide: Price per ounce = Total cost ÷ Weight in ounces.',
  },
  {
    question: "What's the per-ounce cost for a 50 oz item priced at $5?",
    answer: '5 ÷ 50 = 0.10. The per-ounce cost is $0.10.',
  },
  {
    question: 'What does price per ounce mean?',
    answer:
      'It is the cost of one avoirdupois ounce of a product—useful for comparing packages of different sizes.',
  },
  {
    question: 'Why compare price per ounce?',
    answer:
      'Unit pricing helps shoppers spot better value when total package prices and sizes differ.',
  },
  {
    question: 'Can I calculate price per ounce using pounds?',
    answer:
      'Yes. 1 pound = 16 ounces. Select lb as the unit; the calculator converts before dividing.',
  },
  {
    question: 'How many ounces are in a pound?',
    answer: 'There are 16 avoirdupois ounces in one pound.',
  },
  {
    question: 'Can I compare products with different weights?',
    answer:
      'Yes. Compare their prices per ounce after converting both weights to ounces—not their total prices alone.',
  },
  {
    question: 'Can I use grams or kilograms?',
    answer:
      'Yes. Supported units include oz, lb, g, kg, and mg. All convert to ounces for comparison.',
  },
  {
    question: 'Is price per ounce the same as price per fluid ounce?',
    answer:
      'No. Ounces here measure weight. Fluid ounces measure volume. This calculator does not convert fluid ounces.',
  },
];
