import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cr-def', label: 'Cube root definition' },
  { id: 'cr-what', label: 'What is the cube root of?' },
  { id: 'cr-perfect', label: 'Perfect cubes list' },
  { id: 'cr-graph', label: 'Cube root function and graph' },
  { id: 'cr-mental', label: 'Calculate in your head' },
  { id: 'cr-calc', label: 'On a regular calculator' },
  { id: 'cr-examples', label: 'Examples' },
  { id: 'cr-roots', label: 'Math root calculator' },
  { id: 'cr-math', label: 'The mathematics of the cube root' },
  { id: 'cr-using', label: 'How to use this calculator' },
  { id: 'cr-faq', label: 'FAQs' },
];

export const CR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I find the cube root of a number?',
    answer:
      'Find y such that y³ = x. Then y = ∛x. Perfect cubes give integers; others need approximation or radicals.',
  },
  {
    question: 'What is the cube root of 8?',
    answer: '∛8 = 2 because 2×2×2 = 8.',
  },
  {
    question: 'What is the cube root of 27?',
    answer: '∛27 = 3 because 3³ = 27.',
  },
  {
    question: 'What is the cube root of 64?',
    answer: '∛64 = 4 because 4³ = 64.',
  },
  {
    question: 'What is the cube root of negative numbers?',
    answer:
      'Negative reals have negative real cube roots. Example: ∛(−8) = −2.',
  },
  {
    question: 'How do I calculate cube roots without a calculator?',
    answer:
      'Memorize common perfect cubes, estimate between neighbors, or use prime factorization.',
  },
  {
    question: 'How do I simplify cube roots?',
    answer:
      'Factor the integer and extract groups of three identical prime factors: ∛(a³b) = a∛b.',
  },
  {
    question: 'Is the cube root of a negative number negative?',
    answer: 'Yes for the real cube root: ∛(−x) = −∛x when x ≥ 0.',
  },
  {
    question: 'What is the cube root of zero?',
    answer: '∛0 = 0.',
  },
  {
    question: 'What are perfect cubes?',
    answer:
      'Integers of the form n³, such as 1, 8, 27, 64, 125, and their negatives.',
  },
  {
    question: 'Can cube roots be decimals?',
    answer: 'Yes. Example: ∛0.125 = 0.5.',
  },
  {
    question: 'What is the difference between a square root and a cube root?',
    answer:
      '√x needs two equal factors (nonnegative for reals). ∛x needs three and is defined for all reals.',
  },
  {
    question: 'What is the cube root function?',
    answer:
      'f(x) = ∛x has domain ℝ, range ℝ, is continuous and strictly increasing.',
  },
  {
    question: 'How do I calculate cube roots using exponents?',
    answer:
      '∛x = x^(1/3). Prefer a dedicated cube-root function for negative x in software.',
  },
  {
    question: 'Is the cube root of every real number defined?',
    answer: 'Yes — every real number has exactly one real cube root.',
  },
];
