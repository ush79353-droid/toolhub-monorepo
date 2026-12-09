import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dt-what', label: 'What is divisibility?' },
  { id: 'dt-how', label: 'How to use this calculator' },
  { id: 'dt-rules', label: 'Common divisibility rules' },
  { id: 'dt-examples', label: 'Examples' },
  { id: 'dt-apps', label: 'Applications' },
  { id: 'dt-faq', label: 'FAQs' },
];

export const DT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a divisibility test?',
    answer:
      'A shortcut that decides whether one integer divides another without long division — usually by looking at digits or combining smaller tests. The exact condition is remainder zero.',
  },
  {
    question: 'How do I know if a number is divisible by another number?',
    answer:
      'n is divisible by d when n mod d = 0 (d ≠ 0). Equivalently, n = d × k for some integer k.',
  },
  {
    question: 'What are the divisibility rules from 1 to 10?',
    answer:
      '2: last digit even. 3: digit sum ÷3. 4: last two digits ÷4. 5: ends in 0 or 5. 6: both 2 and 3. 7: double last digit and subtract. 8: last three digits ÷8. 9: digit sum ÷9. 10: ends in 0. (1 divides every integer.)',
  },
  {
    question: 'How do I test divisibility by 7?',
    answer:
      'Take the last digit, double it, and subtract from the remaining number. Repeat until the result is small enough to check. Example: 203 → 20 − 2×3 = 14, and 14 ÷ 7 = 2.',
  },
  {
    question: 'How do I test divisibility by 11?',
    answer:
      'Form the alternating sum of digits. If that difference is 0 or a multiple of 11, the number is divisible by 11. Example: 121 → (1+1)−2 = 0.',
  },
  {
    question: 'Is zero divisible by every nonzero integer?',
    answer:
      'Yes. 0 = d × 0 for any nonzero d, so 0 mod d = 0. Division by zero is undefined.',
  },
  {
    question: 'Can negative numbers be divisible?',
    answer:
      'Yes. Divisibility is defined for all integers. This calculator applies digit rules to |n| while showing your original signed input.',
  },
  {
    question: 'What is the fastest divisibility test?',
    answer:
      'It depends on the divisor. Last-digit rules (2, 5, 10) are instant; combined tests (6, 12, 15) reuse smaller rules; 7 and 13 may need a few reduction steps.',
  },
  {
    question: 'How do divisibility tests help simplify fractions?',
    answer:
      'Shared factors found via divisibility rules can cancel in numerator and denominator when reducing a fraction.',
  },
  {
    question: 'Can I test multiple divisors simultaneously?',
    answer:
      'Yes. Choose Multiple tests mode, select the divisors you want, and read the results table.',
  },
];
