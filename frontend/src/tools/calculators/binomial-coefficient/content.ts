import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'bc-intro', label: 'Introduction' },
  { id: 'bc-binomial', label: 'What is a binomial?' },
  { id: 'bc-combination', label: 'A combination: meaning' },
  { id: 'bc-perm', label: 'Permutation vs. combination' },
  { id: 'bc-example', label: 'Example: using the calculator' },
  { id: 'bc-theorem', label: 'The binomial theorem' },
  { id: 'bc-pascal', label: "Pascal's triangle" },
  { id: 'bc-use', label: 'How to use this calculator' },
  { id: 'bc-faq', label: 'FAQs' },
];

export const BC_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the formula for a binomial coefficient?',
    answer:
      'C(n, k) = n! / (k! (n − k)!), where n is the total number of items and k is how many you choose.',
  },
  {
    question: 'How do you find 4 choose 2?',
    answer: 'C(4, 2) = 4! / (2! · 2!) = 24 / 4 = 6.',
  },
  {
    question: 'How do you find 6 choose 2?',
    answer: 'C(6, 2) = 6! / (2! · 4!) = 720 / 48 = 15.',
  },
  {
    question: 'How do you find 6 choose 3?',
    answer: 'C(6, 3) = 6! / (3! · 3!) = 720 / 36 = 20.',
  },
  {
    question: "How are binomial coefficients and Pascal's triangle related?",
    answer:
      "Each entry in Pascal's triangle is a binomial coefficient C(n, k), and interior values satisfy C(n, k) = C(n−1, k−1) + C(n−1, k).",
  },
  {
    question: 'What is the difference between permutations and combinations?',
    answer:
      'Permutations care about order (P(n, k) = n! / (n−k)!). Combinations do not (C(n, k) = n! / (k! (n−k)!)).',
  },
  {
    question: 'Can a binomial coefficient be zero?',
    answer:
      'Yes. For non-negative integers, C(n, k) = 0 when k > n — you cannot choose more items than exist.',
  },
  {
    question: 'What happens when k equals zero or n?',
    answer: 'C(n, 0) = C(n, n) = 1.',
  },
  {
    question: 'Are binomial coefficients always integers?',
    answer:
      'For non-negative integers n and k, yes — C(n, k) is always a non-negative integer.',
  },
];
