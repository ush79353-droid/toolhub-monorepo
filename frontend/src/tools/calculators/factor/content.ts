import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FAC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'fac-what', label: 'What is a factor?' },
  { id: 'fac-div', label: 'Divisibility rules' },
  { id: 'fac-pairs', label: 'Factor pairs' },
  { id: 'fac-prime', label: 'Prime factorization' },
  { id: 'fac-how', label: 'How to find all factors' },
  { id: 'fac-ref', label: 'Factor reference' },
  { id: 'fac-faq', label: 'FAQs' },
];

export const FAC_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a factor?',
    answer:
      'A positive factor of n divides n exactly (remainder 0). If a×b = n, then a and b are factors of n.',
  },
  {
    question: 'How do I find all factors of a number?',
    answer:
      'Test divisors from 1 through √|n|. Each divisor a pairs with |n|/a. Sort the unique positive results.',
  },
  {
    question: 'What are the factors of 12?',
    answer: '1, 2, 3, 4, 6, and 12.',
  },
  {
    question: 'What is the difference between factors and multiples?',
    answer:
      'Factors divide a number; multiples are what you get by multiplying it (e.g. multiples of 4 include 4, 8, 12, …).',
  },
  {
    question: 'What is a prime factor?',
    answer:
      'A prime number that divides the given integer. For 60, the distinct prime factors are 2, 3, and 5.',
  },
  {
    question: 'What is prime factorization?',
    answer:
      'Writing a number as a product of primes, often with exponents — e.g. 36 = 2²×3².',
  },
  {
    question: 'Can a number have infinitely many factors?',
    answer:
      'Positive integers have finitely many positive factors. Zero has infinitely many integer divisors.',
  },
  {
    question: 'What are factor pairs?',
    answer:
      'Two positive integers whose product equals |n|, such as 3×12 for 36.',
  },
  {
    question: 'Does every number have a factor of 1?',
    answer: 'Every positive integer has 1 as a positive factor.',
  },
  {
    question: 'How do I find the greatest common factor?',
    answer:
      'List factors of each number and take the largest shared one, or use the Euclidean algorithm on the two integers.',
  },
  {
    question: 'Is 1 a prime number?',
    answer: 'No. 1 is neither prime nor composite.',
  },
  {
    question: 'Can negative numbers have factors?',
    answer:
      'Yes in the integer-divisor sense. This calculator lists positive factors of |n| and notes the original sign.',
  },
];
