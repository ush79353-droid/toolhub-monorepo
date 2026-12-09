import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ci-what', label: 'What are consecutive integers?' },
  { id: 'ci-props', label: 'Properties' },
  { id: 'ci-sum', label: 'Sum of consecutive integers' },
  { id: 'ci-even', label: 'Consecutive even integers' },
  { id: 'ci-odd', label: 'Consecutive odd integers' },
  { id: 'ci-from-sum', label: 'Find from sum' },
  { id: 'ci-examples', label: 'Examples' },
  { id: 'ci-apps', label: 'Applications' },
  { id: 'ci-using', label: 'Using the calculator' },
  { id: 'ci-faq', label: 'FAQs' },
];

export const CI_FAQS: readonly FAQItem[] = [
  {
    question: 'What are consecutive integers?',
    answer:
      'Whole numbers that follow one another with a difference of exactly 1, such as 3, 4, 5.',
  },
  {
    question: 'What are three consecutive integers?',
    answer: 'n, n+1, n+2 for any integer n.',
  },
  {
    question: 'What are five consecutive integers?',
    answer: 'Example: 1, 2, 3, 4, 5.',
  },
  {
    question: 'What is the formula for consecutive integers?',
    answer: 'n, n+1, n+2, …, n+k−1 for starting integer n and k terms.',
  },
  {
    question: 'What is the formula for the sum of consecutive integers?',
    answer: 'S = k(a+l)/2, or S = k(2n+k−1)/2.',
  },
  {
    question: 'What are consecutive even integers?',
    answer: 'Even integers differing by 2, such as 2, 4, 6, 8.',
  },
  {
    question: 'What are consecutive odd integers?',
    answer: 'Odd integers differing by 2, such as 1, 3, 5, 7.',
  },
  {
    question: 'Can consecutive integers be negative?',
    answer: 'Yes. Example: −4, −3, −2, −1, 0.',
  },
  {
    question: 'Is zero a consecutive integer?',
    answer:
      'Zero is an integer and can appear in a consecutive sequence, such as −1, 0, 1.',
  },
  {
    question: 'What is the sum of three consecutive integers?',
    answer: 'For n, n+1, n+2 the sum is 3n+3. Example: 4+5+6=15.',
  },
  {
    question: 'How do I find consecutive integers from their sum?',
    answer:
      'Use n = (2S − k(k−1))/(2k) and require n to be an integer of the correct type.',
  },
  {
    question: 'Is the product of two consecutive integers always even?',
    answer:
      'Yes — among any two consecutive integers, one is even, so the product is even.',
  },
  {
    question: 'What is the average of consecutive integers?',
    answer: 'Average = (first + last) / 2.',
  },
  {
    question: 'How many integers are there between two consecutive integers?',
    answer: 'None — consecutive integers have no integers strictly between them.',
  },
  {
    question:
      'What is the difference between consecutive integers and consecutive even integers?',
    answer:
      'Consecutive integers differ by 1; consecutive even integers differ by 2.',
  },
];
