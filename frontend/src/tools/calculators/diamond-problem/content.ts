import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dp-what', label: 'What is a diamond problem?' },
  { id: 'dp-case1', label: 'Case 1: two factors' },
  { id: 'dp-case2', label: 'Case 2: one factor' },
  { id: 'dp-case3', label: 'Case 3: product and sum' },
  { id: 'dp-faq', label: 'FAQs' },
];

export const DP_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the purpose of a diamond problem?',
    answer:
      'It practices the link between two numbers, their product, and their sum — the same relationship used when factoring quadratics.',
  },
  {
    question: 'How do you solve a diamond problem?',
    answer:
      'Use known values: multiply/add two factors; divide or subtract to find a missing factor; or solve t² − St + P = 0 when product and sum are given.',
  },
  {
    question: 'What goes on the top of a diamond problem?',
    answer: 'The product of the two factors.',
  },
  {
    question: 'What goes on the bottom of a diamond problem?',
    answer: 'The sum of the two factors.',
  },
  {
    question: 'How do you find two numbers from product and sum?',
    answer:
      'Search factor pairs of the product whose sum matches, or solve the quadratic t² − St + P = 0.',
  },
  {
    question: 'Can diamond problems have negative numbers?',
    answer:
      'Yes. Both factors can be negative, or one positive and one negative when the product is negative.',
  },
  {
    question: 'Can diamond problems have decimal answers?',
    answer: 'Yes. This calculator supports decimal factors.',
  },
  {
    question: 'What happens if no real factors exist?',
    answer:
      'If D = S² − 4P < 0, there is no real factor pair for that product and sum.',
  },
  {
    question: 'How are diamond problems related to quadratic factoring?',
    answer:
      'The factors a and b give (t − a)(t − b) = t² − (a+b)t + ab, matching the sum and product on the diamond.',
  },
  {
    question: 'Can both factors be the same?',
    answer: 'Yes — when D = 0, the factors are equal (for example 5 and 5).',
  },
];
