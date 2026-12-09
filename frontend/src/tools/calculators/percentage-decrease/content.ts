import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pd-how', label: 'How do I calculate percent decrease?' },
  { id: 'pd-formula', label: 'Percent decrease formula' },
  { id: 'pd-example', label: 'Worked example' },
  { id: 'pd-apps', label: 'Real-life applications' },
  { id: 'pd-related', label: 'Related concepts' },
  { id: 'pd-table', label: 'Examples table' },
  { id: 'pd-faq', label: 'FAQs' },
];

export const PD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the percentage decrease from 100 to 10?',
    answer: '90% decrease.',
  },
  {
    question: 'What is the percentage decrease from 5000 to 1000?',
    answer: '80% decrease.',
  },
  {
    question: 'How do you calculate percentage decrease?',
    answer:
      '(Initial − final) ÷ initial × 100, when the initial value is positive and the final is not greater than the initial.',
  },
  {
    question:
      'What is the difference between percentage decrease and percentage change?',
    answer:
      'Decrease specifically describes a reduction. Percentage change can be positive (increase) or negative (decrease).',
  },
  {
    question: 'Can percentage decrease be greater than 100%?',
    answer:
      'Not for nonnegative values with a positive initial — at most 100% when the final is zero.',
  },
  {
    question: 'What does a 20% decrease mean?',
    answer: '80% of the original value remains.',
  },
  {
    question: 'What is a 50% decrease from 200?',
    answer: 'The final value is 100.',
  },
  {
    question: 'What happens when the final value is zero?',
    answer: 'With a positive initial, the decrease is 100%.',
  },
  {
    question: 'Can you calculate percentage decrease when the initial value is zero?',
    answer: 'No — the standard formula divides by the initial value, so it is undefined.',
  },
  {
    question: 'How do I calculate the original value before a percentage decrease?',
    answer: 'Original = final ÷ (1 − r/100), with r < 100.',
  },
];
