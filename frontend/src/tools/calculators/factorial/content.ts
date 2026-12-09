import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FACT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'fact-what', label: 'What is a factorial?' },
  { id: 'fact-how', label: 'How to calculate' },
  { id: 'fact-props', label: 'Properties' },
  { id: 'fact-gamma', label: 'Non-integer values' },
  { id: 'fact-double', label: 'Double factorial' },
  { id: 'fact-table', label: 'Common values' },
  { id: 'fact-apps', label: 'Applications' },
  { id: 'fact-code', label: 'Programming' },
  { id: 'fact-faq', label: 'FAQs' },
];

export const FACT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a factorial?',
    answer:
      'n! is the product of all positive integers from n down to 1. Notation uses an exclamation mark.',
  },
  {
    question: 'What is 0 factorial?',
    answer: '0! = 1 by definition (the empty product).',
  },
  {
    question: 'What is 1 factorial?',
    answer: '1! = 1.',
  },
  {
    question: 'How do I calculate a factorial?',
    answer:
      'Multiply n × (n−1) × … × 1, or use n! = n × (n−1)! with base 0! = 1.',
  },
  {
    question: 'What is 5 factorial?',
    answer: '5! = 5×4×3×2×1 = 120.',
  },
  {
    question: 'What is the factorial formula?',
    answer: 'n! = n(n−1)(n−2)⋯1 for n ≥ 1, and 0! = 1.',
  },
  {
    question: 'Can factorials be negative?',
    answer:
      'Standard n! is for non-negative integers. Extending via the Gamma function needs care about poles and domain.',
  },
  {
    question: 'Why does factorial grow so quickly?',
    answer:
      'Each step multiplies by a larger integer, so values explode (10! is already over 3 million).',
  },
  {
    question: 'What is a double factorial?',
    answer:
      'n!! multiplies every other integer down to 1 or 2 (e.g. 7!! = 7×5×3×1). It is not (n!)².',
  },
  {
    question: 'What is the difference between factorial and Gamma function?',
    answer:
      'For positive integers, Γ(n) = (n−1)!. Gamma extends that relationship to many non-integer arguments.',
  },
  {
    question: 'Where are factorials used?',
    answer:
      'Permutations, combinations, probability, series, and many counting problems in computer science.',
  },
  {
    question: 'How do I calculate large factorials?',
    answer:
      'Use arbitrary-precision integers (BigInt). This calculator multiplies with BigInt up to the supported limit.',
  },
  {
    question: 'What is 10 factorial?',
    answer: '10! = 3,628,800.',
  },
  {
    question: 'Is factorial multiplication or addition?',
    answer: 'Multiplication — never addition of 1 through n.',
  },
];
