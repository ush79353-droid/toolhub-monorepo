import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ENGINE_HP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ehp-et', label: 'Elapsed Time (ET) Method' },
  { id: 'ehp-trap', label: 'Trap-Speed Method' },
  { id: 'ehp-precautions', label: 'Precautions' },
  { id: 'ehp-what', label: 'What Is Horsepower?' },
  { id: 'ehp-measure', label: 'Measuring Horsepower' },
  { id: 'ehp-gross-net', label: 'Gross or Net Horsepower' },
  { id: 'ehp-torque', label: 'Horsepower Versus Torque' },
  { id: 'ehp-perf', label: 'Horsepower and Performance' },
  { id: 'ehp-faq', label: 'FAQs' },
];

export const ENGINE_HP_FAQS: readonly FAQItem[] = [
  {
    question: 'How does the ET method work?',
    answer:
      'HP = Weight / (ET / 5.825)³ with weight in pounds and elapsed time in seconds for a quarter mile.',
  },
  {
    question: 'How does the trap-speed method work?',
    answer:
      'HP = Weight × (Speed / 234)³ using trap speed at the quarter-mile point in mph—not average speed.',
  },
  {
    question: 'Example: 5000 lb and 20 s ET?',
    answer: 'About 123 HP.',
  },
  {
    question: 'Example: 5000 lb and 70 mph trap?',
    answer: 'About 134 HP.',
  },
  {
    question: 'Are these dynamometer readings?',
    answer:
      'No. They are empirical estimates for educational use and can differ from chassis or engine dyno results.',
  },
];
