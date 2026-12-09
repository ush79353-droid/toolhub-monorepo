import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ff-what', label: 'What is the floor function?' },
  { id: 'ff-examples', label: 'Examples' },
  { id: 'ff-properties', label: 'Properties' },
  { id: 'ff-graph', label: 'Graph of the floor function' },
  { id: 'ff-graph-read', label: 'Reading the graph' },
  { id: 'ff-vs-ceil', label: 'Floor vs. ceiling' },
  { id: 'ff-faq', label: 'FAQs' },
];

export const FF_FAQS: readonly FAQItem[] = [
  {
    question: 'Is the floor function continuous?',
    answer:
      'No. It is discontinuous at every integer and constant on each half-open interval [n, n+1).',
  },
  {
    question: 'Is the floor function one-to-one?',
    answer:
      'No. Many real numbers map to the same integer, so it is not injective.',
  },
  {
    question: 'How do I type the floor function in LaTeX?',
    answer: 'Use \\lfloor x \\rfloor for ⌊x⌋.',
  },
  {
    question: 'What is the floor of pi?',
    answer: 'π ≈ 3.14159, so ⌊π⌋ = 3.',
  },
  {
    question: 'How do I calculate the floor of a number?',
    answer:
      'Find the greatest integer less than or equal to x. Integers map to themselves.',
  },
  {
    question: 'What is the floor of a negative number?',
    answer:
      'Floor moves toward −∞. Example: ⌊−1.3⌋ = −2 (not −1).',
  },
  {
    question: 'Can the floor function return a decimal?',
    answer: 'No. The mathematical floor function always returns an integer.',
  },
  {
    question: 'What is the domain of the floor function?',
    answer: 'All real numbers ℝ.',
  },
  {
    question: 'What is the range of the floor function?',
    answer: 'All integers ℤ.',
  },
  {
    question: 'What is the difference between floor and truncation?',
    answer:
      'Truncation toward zero of −2.7 is −2; floor is −3. They agree for nonnegative inputs.',
  },
  {
    question: 'What happens when the input is already an integer?',
    answer: '⌊n⌋ = n for every integer n.',
  },
  {
    question: 'Is the floor function increasing?',
    answer:
      'It is non-decreasing: x ≤ y implies ⌊x⌋ ≤ ⌊y⌋, but it is not strictly increasing.',
  },
];
