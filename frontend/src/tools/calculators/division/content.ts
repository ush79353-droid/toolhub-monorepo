import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DIV_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'div-long', label: 'Long division with remainders' },
  { id: 'div-decimals', label: 'Long division with decimals' },
  { id: 'div-example', label: 'Long division example' },
  { id: 'div-how', label: 'How to use this calculator' },
  { id: 'div-qr', label: 'Quotient and remainder' },
  { id: 'div-signs', label: 'Negative numbers' },
  { id: 'div-zero', label: 'Division by zero' },
  { id: 'div-faq', label: 'FAQs' },
];

export const DIV_FAQS: readonly FAQItem[] = [
  {
    question: 'What is long division?',
    answer:
      'A step-by-step algorithm that builds the quotient digit by digit: divide, multiply, subtract, bring down, and repeat.',
  },
  {
    question: 'How do I lay out long division?',
    answer:
      'Place the dividend under the division bracket, the divisor on the left, and write quotient digits above. Subtract products and bring down digits until finished.',
  },
  {
    question: 'How do I check the result of long division?',
    answer: 'Verify A = B×Q + R with 0 ≤ |R| < |B| under the chosen remainder convention.',
  },
  {
    question: 'What are the five steps of long division?',
    answer: 'Divide, multiply, subtract, bring down, and repeat until no digits remain.',
  },
  {
    question: 'How do I divide decimals?',
    answer:
      'Shift the divisor’s decimal until it is a whole number, shift the dividend the same number of places, then divide as usual and place the decimal in the quotient.',
  },
  {
    question: 'What is the difference between quotient and remainder?',
    answer:
      'The quotient is how many times the divisor fits; the remainder is what is left. In decimal division you usually show a decimal quotient instead of a remainder.',
  },
  {
    question: 'Can I divide negative numbers?',
    answer:
      'Yes. Same signs give a positive quotient; different signs give a negative quotient. This tool uses truncating integer division for Q and R.',
  },
  {
    question: 'What happens when I divide by zero?',
    answer:
      'Division by zero is undefined. Zero divided by a nonzero number is zero.',
  },
  {
    question: 'How do I calculate division with a calculator?',
    answer:
      'Enter A and B, choose a mode, and read C (and Q/R when applicable). Expand steps for long division.',
  },
  {
    question: 'Can I calculate long division with decimals?',
    answer:
      'Yes — clear decimals by scaling both numbers, then run ordinary long division and restore the decimal place in the quotient.',
  },
];
