import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pc-what', label: 'What is percentage change?' },
  { id: 'pc-how', label: 'How to calculate percentage change' },
  { id: 'pc-formula', label: 'Percentage change formula' },
  { id: 'pc-examples', label: 'Examples' },
  { id: 'pc-negative', label: 'Negative numbers' },
  { id: 'pc-vs-diff', label: 'Change vs difference' },
  { id: 'pc-table', label: 'Reference table' },
  { id: 'pc-faq', label: 'FAQs' },
];

export const PC_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you calculate percentage change?',
    answer:
      '(New − original) ÷ original × 100. Positive means increase; negative means decrease when the original is positive.',
  },
  {
    question: 'What is the percentage change from 50 to 100?',
    answer: '100% increase.',
  },
  {
    question: 'What is the percentage change from 100 to 50?',
    answer: '50% decrease.',
  },
  {
    question: 'What is the percentage change from 10 to 20?',
    answer: '100% increase.',
  },
  {
    question: 'What is the percentage change from 20 to 10?',
    answer: '50% decrease.',
  },
  {
    question: 'What is the percentage change from 5 to 4?',
    answer: '20% decrease.',
  },
  {
    question:
      'What is the difference between percentage change and percentage difference?',
    answer:
      'Change uses a reference original. Difference compares two values using the average of their absolute values.',
  },
  {
    question: 'Can percentage change be negative?',
    answer:
      'Yes — a negative result means the new value is lower relative to a positive original (a decrease).',
  },
  {
    question: 'Can percentage change be greater than 100%?',
    answer:
      'Yes. Growing from 100 to 250 is a 150% increase — more than the original amount.',
  },
  {
    question: 'What happens when the original value is zero?',
    answer:
      'Conventional percentage change is undefined (division by zero). This calculator rejects that case.',
  },
  {
    question: 'How do you calculate percentage growth?',
    answer:
      'Use the same change formula: (new − original) / original × 100 for the growth rate.',
  },
  {
    question: 'How do you calculate reverse percentage change?',
    answer:
      'Original = final ÷ (1 ± r/100), using + for an increase and − for a decrease.',
  },
];
