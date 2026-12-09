import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AV_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'av-what', label: 'What is absolute value? — definition' },
  { id: 'av-useful', label: 'Is absolute value useful?' },
  { id: 'av-graphs', label: 'Absolute value functions and graphs' },
  { id: 'av-equations', label: 'Equations and inequalities' },
  { id: 'av-how', label: 'How to use this calculator' },
  { id: 'av-faq', label: 'FAQs' },
];

export const AV_FAQS: readonly FAQItem[] = [
  {
    question: 'What is absolute value?',
    answer:
      'Absolute value |x| is the distance from x to 0 on the number line. It is always ≥ 0.',
  },
  {
    question: 'What is |−5|?',
    answer: '|−5| = 5.',
  },
  {
    question: 'Can absolute value be negative?',
    answer: 'No. By definition |x| ≥ 0 for every real x.',
  },
  {
    question: 'How do you solve |x| = a?',
    answer:
      'If a > 0, then x = a or x = −a. If a = 0, then x = 0. If a < 0, there is no real solution.',
  },
  {
    question: 'What does |x| < a mean?',
    answer: 'For a > 0, it means −a < x < a.',
  },
];
