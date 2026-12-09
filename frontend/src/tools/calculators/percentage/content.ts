import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PCT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pct-how', label: 'How to use this calculator' },
  { id: 'pct-what', label: 'What is a percentage?' },
  { id: 'pct-calc', label: 'How to calculate percentages' },
  { id: 'pct-inc', label: 'Percentage increase & decrease' },
  { id: 'pct-change-diff', label: 'Change vs difference vs points' },
  { id: 'pct-formulas', label: 'Common formulas' },
  { id: 'pct-examples', label: 'Practical examples' },
  { id: 'pct-faq', label: 'FAQs' },
];

export const PCT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a percentage?',
    answer:
      'A percentage is a number expressed per hundred. 25% means 25/100 = 0.25.',
  },
  {
    question: 'How do I calculate a percentage of a number?',
    answer: 'Multiply the number by (percent ÷ 100). Example: 25% of 200 = 50.',
  },
  {
    question: 'How do I calculate what percentage one number is of another?',
    answer: 'Divide the part by the whole, then multiply by 100.',
  },
  {
    question: 'How do I calculate percentage increase?',
    answer:
      '(New − original) ÷ original × 100. From 100 to 125 is a 25% increase.',
  },
  {
    question: 'How do I calculate percentage decrease?',
    answer:
      '(Original − new) ÷ original × 100. From 200 to 150 is a 25% decrease.',
  },
  {
    question:
      'What is the difference between percentage change and percentage difference?',
    answer:
      'Change uses a starting base. Difference compares two values using their average absolute magnitude — neither is the “original.”',
  },
  {
    question: 'How do I calculate a percentage without a calculator?',
    answer:
      'Convert the percent to a decimal (move the point two places left) and multiply, or scale fractions to 100.',
  },
  {
    question: 'How do I find the original price after a discount?',
    answer:
      'Original = discounted ÷ (1 − discount/100). Example: 80 after 20% off → 100.',
  },
  {
    question: 'Can percentages be greater than 100%?',
    answer:
      'Yes. Values larger than the whole (or growth beyond doubling, etc.) produce percentages over 100%.',
  },
  {
    question: 'What is 50% of a number?',
    answer: 'Half of it — multiply by 0.5.',
  },
  {
    question: 'What is the difference between a percentage and a percentage point?',
    answer:
      'From 20% to 25% is 5 percentage points, but a 25% relative increase ((25−20)/20 × 100).',
  },
  {
    question: 'How do I calculate percentage change from zero?',
    answer:
      'Conventional percentage change is undefined when the starting value is zero — the calculator rejects that case.',
  },
];
