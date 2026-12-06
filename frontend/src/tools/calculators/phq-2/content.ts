import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PHQ2_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the PHQ-2?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'interpretation', label: 'Screen positive & reference stats' },
  { id: 'faq', label: 'FAQ' },
];

export const PHQ2_FAQS = [
  {
    question: 'What is a depression screening test?',
    answer:
      'Screening questionnaires such as the PHQ-2 ask about recent mood symptoms to flag people who may need further evaluation. They estimate risk of depression; they do not replace clinical assessment or diagnosis.',
  },
  {
    question: 'Does a negative PHQ-2 score mean I am not depressed?',
    answer:
      'No. A total below 3 is commonly called a negative screen, but depression can still be present. Symptoms, duration, functional impact, and clinical judgment matter beyond this two-item tool.',
  },
  {
    question: 'What should I do if my PHQ-2 screen is positive?',
    answer:
      'A total of 3 or higher is often used to prompt follow-up (for example, fuller PHQ-9 assessment or talking with a clinician). Seek professional help if symptoms are distressing or persistent; in an emergency, use local crisis services.',
  },
] as const;