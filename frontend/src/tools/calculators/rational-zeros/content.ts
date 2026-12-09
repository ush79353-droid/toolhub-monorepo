import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RZ_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'rz-what', label: 'What is a rational zero?' },
  { id: 'rz-theorem', label: 'Rational Root Theorem' },
  { id: 'rz-how', label: 'How to find possible rational zeros' },
  { id: 'rz-use', label: 'How to use this calculator' },
  { id: 'rz-examples', label: 'Worked examples' },
  { id: 'rz-actual', label: 'Finding actual rational zeros' },
  { id: 'rz-faq', label: 'FAQs' },
];

export const RZ_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a rational zero?',
    answer:
      'A rational number r = p/q that makes P(r) = 0. Possible candidates come from the Rational Root Theorem; only tested values that give zero are actual zeros.',
  },
  {
    question: 'What is the Rational Root Theorem?',
    answer:
      'If p/q is a rational zero in lowest terms, then p divides the constant term a₀ and q divides the leading coefficient aₙ.',
  },
  {
    question: 'How do you find all possible rational zeros?',
    answer:
      'List factors of a₀ and aₙ, form ±p/q, reduce fractions, and remove duplicates. Then test each candidate in P(x).',
  },
  {
    question:
      'What is the difference between rational zeros and possible rational zeros?',
    answer:
      'Possible zeros are the theorem’s candidates. Actual rational zeros are those candidates that satisfy P(r) = 0.',
  },
  {
    question: 'Can a polynomial have no rational zeros?',
    answer:
      'Yes. For example x² − 2 has irrational zeros ±√2 and no rational zeros.',
  },
  {
    question: 'What happens if the constant term is zero?',
    answer:
      'Then x = 0 is a root. Factor out the matching power of x, then apply the theorem to the remaining polynomial.',
  },
  {
    question: 'Can a rational zero be negative?',
    answer:
      'Yes. Always include both +p/q and −p/q in the candidate list.',
  },
  {
    question: 'How do you verify a rational zero?',
    answer:
      'Substitute into P(x), or use synthetic division and check that the remainder is zero.',
  },
  {
    question: 'Does the Rational Root Theorem find irrational roots?',
    answer:
      'No. It only lists possible rational candidates. Irrational or complex roots need other methods.',
  },
  {
    question: 'Can the Rational Root Theorem be used for higher-degree polynomials?',
    answer:
      'Yes, for any positive integer degree with integer (or scaled decimal) coefficients. This tool supports degrees 2–10.',
  },
  {
    question: 'What if the leading coefficient is 1?',
    answer:
      'Then possible rational zeros are exactly the integer factors of the constant term (positive and negative).',
  },
  {
    question: 'What if a polynomial has missing terms?',
    answer:
      'Enter 0 for missing powers. Example: x³ + 2x − 3 → coefficients 1, 0, 2, −3.',
  },
];
