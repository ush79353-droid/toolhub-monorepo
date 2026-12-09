import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tp-what', label: 'What is time percentage?' },
  { id: 'tp-how', label: 'How to calculate time percentage' },
  { id: 'tp-use', label: 'How to use this calculator' },
  { id: 'tp-examples', label: 'Examples' },
  { id: 'tp-apps', label: 'Real-life applications' },
  { id: 'tp-faq', label: 'FAQs' },
];

export const TP_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I compare two time durations?',
    answer:
      'Convert both to the same unit (or seconds), divide the first by the second, and multiply by 100.',
  },
  {
    question: 'What is a time percentage?',
    answer:
      'It shows how much one period of time takes up compared with another time period.',
  },
  {
    question: 'What is the time percentage of 2 hours in relation to 8 hours?',
    answer: '25%. (2 / 8) × 100 = 25%.',
  },
  {
    question: 'What is the time percentage of 1 hour in relation to 1 day?',
    answer: 'About 4.1667%. (1 / 24) × 100.',
  },
  {
    question: 'How do you calculate the percentage of time?',
    answer:
      'Time % = (first duration ÷ second duration) × 100 after converting both to a common unit.',
  },
  {
    question: 'Can a time percentage exceed 100%?',
    answer:
      'Yes — if the first duration is longer than the second, the result is over 100%.',
  },
  {
    question: 'Can I compare hours with minutes?',
    answer:
      'Yes. This calculator converts both durations to seconds before dividing.',
  },
  {
    question: 'What happens if the second time duration is zero?',
    answer:
      'The calculation is undefined because division by zero is not possible.',
  },
  {
    question: 'How do I calculate what percentage of a day I spend on an activity?',
    answer:
      'Enter the activity duration as the first value and 1 day (or 24 hours) as the second, then read the percentage.',
  },
];
