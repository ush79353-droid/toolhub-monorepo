import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DEC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dec-add', label: 'Adding decimals' },
  { id: 'dec-sub', label: 'Subtracting decimals' },
  { id: 'dec-mul', label: 'Multiplying decimals' },
  { id: 'dec-div', label: 'Dividing decimals' },
  { id: 'dec-exp', label: 'Decimal exponents' },
  { id: 'dec-sqrt', label: 'Square root of decimals' },
  { id: 'dec-sq', label: 'Squaring decimals' },
  { id: 'dec-log', label: 'Logarithms with decimals' },
  { id: 'dec-round', label: 'Rounding decimals' },
  { id: 'dec-place', label: 'Decimal place value' },
  { id: 'dec-using', label: 'How to use this calculator' },
  { id: 'dec-faq', label: 'FAQs' },
];

export const DEC_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you add decimals?',
    answer:
      'Align decimal points, add zeros if needed, then add from right to left.',
  },
  {
    question: 'How do you subtract decimals?',
    answer:
      'Align decimal points, borrow when needed, then subtract place by place.',
  },
  {
    question: 'How do you multiply decimals?',
    answer:
      'Multiply as integers, count total decimal places in the factors, then place the point.',
  },
  {
    question: 'How do you divide decimals?',
    answer:
      'Shift decimals to make the divisor whole when helpful, then divide; round repeating quotients.',
  },
  {
    question: 'How do I round a decimal number?',
    answer:
      'Look at the digit after the target place; round up when it is 5 or greater (half-up via Math.round).',
  },
  {
    question: 'How do I convert decimals into fractions?',
    answer:
      'Write over a power of 10 matching the decimal places, then simplify with GCD.',
  },
  {
    question: 'How do I convert fractions into decimals?',
    answer: 'Divide the numerator by the denominator.',
  },
  {
    question: 'What is a terminating decimal?',
    answer: 'A decimal that ends after finitely many digits, such as 0.25.',
  },
  {
    question: 'What is a repeating decimal?',
    answer: 'A decimal with a repeating digit block, such as 1/3 = 0.333…',
  },
  {
    question: 'What are decimal place values?',
    answer:
      'Tenths, hundredths, thousandths, and so on to the right of the decimal point.',
  },
  {
    question: 'How many decimal places should I use?',
    answer:
      'Match the precision needed for the problem; money often uses 2 places.',
  },
  {
    question: 'Can negative decimal numbers be calculated?',
    answer: 'Yes — the same rules apply with signed values.',
  },
  {
    question: 'What is the difference between a decimal and a fraction?',
    answer:
      'Both represent rationals; decimals use base-10 places, fractions use numerator/denominator.',
  },
  {
    question: 'How do I convert decimals into percentages?',
    answer: 'Multiply the decimal by 100 and append %.',
  },
  {
    question: 'Why does my calculator display rounded results?',
    answer:
      'Display precision can truncate repeating or long decimals even when the exact value differs.',
  },
];
