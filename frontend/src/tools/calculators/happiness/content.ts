import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HAPPINESS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the SHS?' },
  { id: 'scoring', label: 'How to score' },
  { id: 'interpretation', label: 'Understanding your mean' },
  { id: 'faq', label: 'FAQ' },
];

export const HAPPINESS_FAQS = [
  {
    question: 'What is the Subjective Happiness Scale?',
    answer:
      'The Subjective Happiness Scale (SHS) is a brief four-item questionnaire developed by Sonja Lyubomirsky and Heidi S. Lepper to measure self-perceived happiness relative to others. It captures subjective comparative judgment, not a clinical diagnosis.',
  },
  {
    question: 'How is item 4 scored?',
    answer:
      'Item 4 describes generally unhappy people. Higher agreement lowers happiness, so the response is reverse-scored (1 becomes 7, 2 becomes 6, 3 becomes 5, 4 stays 4) before averaging with the other three items.',
  },
  {
    question: 'Does my score mean I am depressed?',
    answer:
      'No. The SHS measures subjective happiness on a 1–7 comparative scale. It does not assess depression or replace evaluation by a qualified clinician. Low scores can reflect mood or life circumstances without implying a specific disorder.',
  },
] as const;