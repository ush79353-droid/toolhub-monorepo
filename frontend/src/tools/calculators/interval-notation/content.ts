import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const INC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'inc-intro', label: 'Introduction' },
  { id: 'inc-what', label: 'What is interval notation?' },
  { id: 'inc-write', label: 'How do I write in interval notation?' },
  { id: 'inc-use', label: 'How to use this calculator' },
  { id: 'inc-faq', label: 'FAQs' },
];

export const INC_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I write all real numbers in interval notation?',
    answer: 'Use (−∞, ∞). Infinity always takes parentheses.',
  },
  {
    question: 'When should I use brackets in interval notation?',
    answer:
      'Square brackets include the endpoint. Example: [a, b] means a ≤ x ≤ b.',
  },
  {
    question: 'What is interval notation from 1 to 2?',
    answer:
      'Four forms: [1,2], (1,2), [1,2), (1,2] — choose by whether each end is included.',
  },
  {
    question: 'What is the difference between open and closed intervals?',
    answer:
      'Open intervals use ( ) and exclude ends; closed intervals use [ ] and include ends.',
  },
  {
    question: 'How do I convert inequalities into interval notation?',
    answer:
      'Map each comparison to an endpoint type, then write ±∞ with parentheses when unbounded.',
  },
  {
    question: 'How do I convert interval notation into inequalities?',
    answer:
      'Read brackets vs parentheses as ≤/≥ vs </> and rewrite; unions become OR.',
  },
  {
    question: 'Can interval notation include infinity?',
    answer: 'Yes — (−∞, a], [a, ∞), (−∞, ∞). Never put a bracket next to ∞.',
  },
];
