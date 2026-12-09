import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pd-intro', label: 'Introduction' },
  { id: 'pd-division', label: 'Polynomial division' },
  { id: 'pd-formula', label: 'Polynomial division formula' },
  { id: 'pd-how', label: 'How to do polynomial division' },
  { id: 'pd-long', label: 'Polynomial long division' },
  { id: 'pd-synthetic', label: 'Synthetic division' },
  { id: 'pd-use', label: 'How to use this calculator' },
  { id: 'pd-examples', label: 'Worked examples' },
  { id: 'pd-faq', label: 'FAQs' },
];

export const PD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is polynomial division?',
    answer:
      'Dividing one polynomial P(x) by another D(x) to find quotient Q(x) and remainder R(x) so that P = D·Q + R with deg(R) < deg(D).',
  },
  {
    question: 'How do you divide polynomials?',
    answer:
      'Use long division: divide leading terms, multiply, subtract, bring down the next term, and repeat until the remainder degree is smaller than the divisor.',
  },
  {
    question: 'What is the polynomial division formula?',
    answer: 'P(x) = D(x)·Q(x) + R(x), with deg(R) < deg(D).',
  },
  {
    question:
      'What is the difference between polynomial long division and synthetic division?',
    answer:
      'Long division works for any nonzero divisor. Synthetic division is a shortcut for linear divisors (after writing them as a multiple of x − r).',
  },
  {
    question: 'Can you divide polynomials with missing terms?',
    answer:
      'Yes. Insert zero coefficients for missing powers (for example x³ − 8 → x³ + 0x² + 0x − 8).',
  },
  {
    question: 'What happens when the remainder is zero?',
    answer:
      'The dividend is exactly divisible by the divisor: P(x) = D(x)·Q(x).',
  },
  {
    question: 'Can a polynomial be divided by a constant?',
    answer:
      'Yes. Divide every coefficient by the nonzero constant; the remainder is zero.',
  },
  {
    question: 'What happens when the divisor is zero?',
    answer: 'Division by the zero polynomial is undefined.',
  },
];
