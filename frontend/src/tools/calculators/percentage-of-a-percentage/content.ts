import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const POP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pop-of-number', label: 'Percentage of a number' },
  { id: 'pop-how', label: 'How to use this calculator' },
  { id: 'pop-example', label: 'Example: 40% of 90%' },
  { id: 'pop-meaning', label: 'Percent of a percent' },
  { id: 'pop-successive', label: 'Successive percentage changes' },
  { id: 'pop-table', label: 'Examples table' },
  { id: 'pop-faq', label: 'FAQs' },
];

export const POP_FAQS: readonly FAQItem[] = [
  {
    question: 'What are percentages?',
    answer: 'Percentages represent a proportion out of 100.',
  },
  {
    question: 'How can I find the percentage of a percentage?',
    answer: 'Multiply the two percentages and divide by 100. Example: 40% of 90% = 36%.',
  },
  {
    question: 'Can a percentage of a percentage exceed 100%?',
    answer:
      'Yes, when the inputs are large enough (e.g. 150% of 80% = 120%). The result depends on the inputs.',
  },
  {
    question: 'What is the final value of 160 if the cumulative percentage is 8.75%?',
    answer:
      '8.75% of 160 = 14. Increasing 160 by 8.75% gives 174. Those are different operations.',
  },
  {
    question: 'What is 30% of 80%?',
    answer: '24%.',
  },
  {
    question: 'What is 40% of 50%?',
    answer: '20%.',
  },
  {
    question: 'Is 50% of 50% equal to 25%?',
    answer: 'Yes. 50 × 50 / 100 = 25.',
  },
  {
    question: 'How do I calculate successive percentage increases?',
    answer:
      'Multiply the updated value after each change: V × (1 + p₁/100) × (1 + p₂/100).',
  },
  {
    question: 'Is percentage of percentage the same as percentage points?',
    answer:
      'No. Percentage points measure absolute gaps between percents (e.g. 40% to 90% is 50 points). % of % multiplies proportions.',
  },
  {
    question: 'Can I calculate a percentage of a number using this calculator?',
    answer:
      'Yes — switch to “Percentage of a value” and enter the percent and original amount.',
  },
];
