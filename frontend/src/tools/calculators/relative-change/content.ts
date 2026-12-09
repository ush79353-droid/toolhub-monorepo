import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'rc-what', label: 'What is relative change?' },
  { id: 'rc-how', label: 'How do you calculate it?' },
  { id: 'rc-examples', label: 'Example problems' },
  { id: 'rc-error', label: 'Relative error' },
  { id: 'rc-use', label: 'Using this calculator' },
  { id: 'rc-faq', label: 'FAQs' },
];

export const RC_FAQS: readonly FAQItem[] = [
  {
    question:
      'Why should you use the absolute value of a reference value for relative change?',
    answer:
      'Using |initial| keeps increases positive and decreases negative for typical positive starting values, and avoids flipping interpretation solely because the start is negative.',
  },
  {
    question: 'What is the relative change from 75 to 25?',
    answer:
      'About −0.6667 or −66.67%. Difference −50, then −50 / 75, then × 100.',
  },
  {
    question: 'What is the percent change from 35 to 21?',
    answer: '−40%. (21 − 35) / |35| × 100 = −40%.',
  },
  {
    question: 'What does a positive relative change mean?',
    answer:
      'The final value is greater than the initial value (for a nonzero initial).',
  },
  {
    question: 'What does a negative relative change mean?',
    answer:
      'The final value is smaller than the initial value (for a nonzero initial).',
  },
  {
    question: 'Can relative change be greater than 100%?',
    answer:
      'Yes — when the absolute difference exceeds the absolute value of the initial amount.',
  },
  {
    question: 'Can relative change be calculated when the initial value is zero?',
    answer:
      'No. The formula divides by |initial|, so zero is undefined.',
  },
];
