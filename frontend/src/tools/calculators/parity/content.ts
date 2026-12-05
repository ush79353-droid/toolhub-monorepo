import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PARITY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-parity', label: 'What Is Parity? A Mathematical Definition' },
  {
    id: 'how-to-calculate',
    label: 'How to Calculate Parity: Binary and Decimal Parity',
  },
  { id: 'cs-parity', label: 'Parity in Computer Science' },
  { id: 'faqs', label: 'FAQs' },
];

export const PARITY_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I check if a number is even or odd?',
    answer:
      'Divide the integer by 2 and check the remainder. If the remainder is 0, the number is even; otherwise it is odd. This calculator uses exact integer arithmetic (including negatives).',
  },
  {
    question: 'Is zero even or odd?',
    answer:
      'Zero is even because it is divisible by 2 without a remainder (0 mod 2 = 0).',
  },
  {
    question: 'How do I calculate the parity of a binary message?',
    answer:
      'Count the number of 1 bits. If that count is even, the message has even parity; if odd, it has odd parity. Use Computer Science mode with base 2.',
  },
  {
    question: 'What is the parity of the binary message 1100101?',
    answer:
      '1100101 contains four 1s, so its computer-science (bit-count) parity is even.',
  },
  {
    question:
      'What is the difference between mathematical parity and computer science parity?',
    answer:
      'Mathematical parity asks whether an integer is even or odd (n mod 2). Computer science parity asks whether the count of 1 bits in a binary representation is even or odd. They can disagree—for example decimal 11 is odd as an integer, while binary 1011 has three 1s (odd bit-count parity).',
  },
  {
    question: 'Can negative numbers be even or odd?',
    answer:
      'Yes. Negative integers follow the same parity rules as positive integers (−8 is even; −7 is odd).',
  },
  {
    question: 'Does parity apply to decimal numbers with fractions?',
    answer:
      'Traditional even/odd parity applies to integers. Values such as 2.5 are neither even nor odd and are rejected in Mathematics mode.',
  },
  {
    question: 'What is a parity bit used for?',
    answer:
      'A parity bit is an extra bit added so the total number of 1s is even or odd, providing a simple way to detect certain transmission errors. See the Even Parity Bit and Odd Parity Bit Calculators to generate or verify a parity bit.',
  },
];
