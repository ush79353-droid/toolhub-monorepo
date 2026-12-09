import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cf-math', label: 'Ceiling function in math' },
  { id: 'cf-examples', label: 'Examples' },
  { id: 'cf-graph', label: 'Graph of the ceiling function' },
  { id: 'cf-properties', label: 'Properties' },
  { id: 'cf-vs-floor', label: 'Ceiling vs. floor' },
  { id: 'cf-apps', label: 'Applications' },
  { id: 'cf-faq', label: 'FAQs' },
];

export const CF_FAQS: readonly FAQItem[] = [
  {
    question: 'What does the ceiling function do?',
    answer:
      'It maps a real number x to the smallest integer greater than or equal to x.',
  },
  {
    question: 'What is the domain of the floor and ceiling function?',
    answer: 'Both have domain ℝ — all real numbers.',
  },
  {
    question: 'What is the range of the ceiling function?',
    answer: 'The range is ℤ — all integers.',
  },
  {
    question: 'How do I type the ceiling function in LaTeX?',
    answer: 'Use \\lceil x \\rceil for ⌈x⌉.',
  },
  {
    question: 'What is the ceiling of pi?',
    answer: 'π ≈ 3.14159, so ⌈π⌉ = 4.',
  },
  {
    question: 'How do I calculate the ceiling of a number?',
    answer:
      'List integers ≥ x and take the smallest. Integers map to themselves.',
  },
  {
    question: 'What is the ceiling of a negative number?',
    answer: 'Example: ⌈−2.3⌉ = −2 (not −3).',
  },
  {
    question: 'Is the ceiling function always greater than the input?',
    answer:
      'It is always ≥ the input. Equality holds exactly when x is an integer.',
  },
  {
    question: 'Is the ceiling function continuous?',
    answer:
      'No. It is discontinuous at every integer and constant between consecutive integers.',
  },
  {
    question: 'What is the difference between ceiling and rounding?',
    answer:
      'Ceiling always chooses the smallest integer ≥ x. Rounding picks a nearest integer by a rounding rule.',
  },
  {
    question: 'Can the ceiling function return a negative number?',
    answer: 'Yes. Example: ⌈−4.2⌉ = −4.',
  },
  {
    question: 'What is the ceiling of zero?',
    answer: '⌈0⌉ = 0.',
  },
];
