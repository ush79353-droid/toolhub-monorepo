import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dr-what', label: 'What is a digital root?' },
  { id: 'dr-how', label: 'How this calculator works' },
  { id: 'dr-apps', label: 'Applications' },
  { id: 'dr-props', label: 'Properties' },
  { id: 'dr-manual', label: 'Calculate manually' },
  { id: 'dr-formula', label: 'Formula' },
  { id: 'dr-faq', label: 'FAQs' },
];

export const DR_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a digital root?',
    answer:
      'It is the single digit obtained by repeatedly adding the digits of an integer until only one digit remains.',
  },
  {
    question: 'How do I find the digital root of a number?',
    answer:
      'Add the digits, then add the digits of that sum, and continue until one digit remains. Example: 1+2+3+4+5 = 15 → 1+5 = 6.',
  },
  {
    question: 'What is the digital root of 9?',
    answer: '9. Any positive multiple of 9 has digital root 9 (except 0).',
  },
  {
    question: 'What is the digital root of zero?',
    answer: 'dr(0) = 0.',
  },
  {
    question: 'What is the digital root of 12345?',
    answer: '1+2+3+4+5 = 15, then 1+5 = 6. The digital root is 6.',
  },
  {
    question: 'How is a digital root related to modulo 9?',
    answer:
      'For n > 0, dr(n) ≡ n (mod 9), except when n is divisible by 9 then dr(n) = 9. Equivalently dr(n) = 1 + ((n − 1) mod 9).',
  },
  {
    question: 'Can a digital root be negative?',
    answer:
      'The final digital root is 0–9. For a negative integer, this tool uses the absolute value while showing your original input.',
  },
  {
    question: 'What is the digital root of a perfect square?',
    answer:
      'A positive perfect square can only have digital root 1, 4, 7, or 9. Other residues rule out a perfect square.',
  },
  {
    question: 'How can digital roots check multiplication?',
    answer:
      'Compare digital roots of factors and product (casting out nines). Matching roots do not prove correctness; a mismatch flags an error.',
  },
  {
    question: 'Is a digital root always a single digit?',
    answer: 'Yes. The result is always an integer from 0 through 9.',
  },
];
