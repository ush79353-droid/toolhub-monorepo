import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PTG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ptg-formula', label: 'Percent to goal formula' },
  { id: 'ptg-example', label: 'Worked example' },
  { id: 'ptg-apps', label: 'Real-life applications' },
  { id: 'ptg-remaining', label: 'Progress and remaining' },
  { id: 'ptg-faq', label: 'FAQs' },
];

export const PTG_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate percentage to goal?',
    answer:
      'Divide progress by goal, then multiply by 100. That result is your percent to goal.',
  },
  {
    question: 'What is the percent to goal if the progress value is 15 and the goal is 26?',
    answer: 'About 57.69%. (15 / 26) × 100 ≈ 57.69%.',
  },
  {
    question: 'What is the percent to goal if the progress value is 20 and the goal is 400?',
    answer: '5%. (20 / 400) × 100 = 5%.',
  },
  {
    question: 'What is the percent to goal if the progress value is 440 and the goal is 1000?',
    answer: '44%. (440 / 1000) × 100 = 44%.',
  },
  {
    question: 'Can my percentage to goal exceed 100%?',
    answer:
      'Yes. If progress is greater than the goal, the percentage is above 100%.',
  },
  {
    question: 'What happens if my progress is zero?',
    answer: 'With a positive goal, percent to goal is 0%.',
  },
  {
    question: 'What happens if my goal is zero?',
    answer:
      'The percentage cannot be calculated because division by zero is undefined.',
  },
  {
    question: 'How do I calculate the remaining amount toward my goal?',
    answer: 'Remaining = goal − progress. A negative remaining means you exceeded the target.',
  },
];
