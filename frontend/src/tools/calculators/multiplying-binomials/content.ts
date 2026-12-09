import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mb-intro', label: 'Introduction' },
  { id: 'mb-binom', label: 'Binomials and polynomials' },
  { id: 'mb-how', label: 'How to multiply binomials' },
  { id: 'mb-foil', label: 'FOIL method formula' },
  { id: 'mb-example', label: 'Calculator example' },
  { id: 'mb-faq', label: 'FAQs' },
];

export const MB_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a binomial?',
    answer:
      'A polynomial with exactly two nonzero terms, such as x + 2 or 3x − 2.',
  },
  {
    question: 'What does FOIL stand for?',
    answer: 'First, Outer, Inner, Last — the four products when multiplying two binomials.',
  },
  {
    question: 'How do I multiply (ax + b)(cx + d)?',
    answer:
      'acx² + (ad + bc)x + bd. Combine the two middle terms into one linear coefficient.',
  },
  {
    question: 'Can coefficients be negative or zero?',
    answer:
      'Yes. Negative signs are kept in the expansion; zero terms are dropped from the simplified polynomial.',
  },
];
