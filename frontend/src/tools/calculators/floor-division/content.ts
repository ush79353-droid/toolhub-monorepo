import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FLOOR_DIV_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'floor-div-what', label: 'What is floor division?' },
  { id: 'floor-div-how', label: 'How to perform floor division' },
  { id: 'floor-div-life', label: 'Real-life examples' },
  { id: 'floor-div-formula', label: 'Formula' },
  { id: 'floor-div-langs', label: 'Languages compared' },
  { id: 'floor-div-neg', label: 'Negative numbers' },
  { id: 'floor-div-faq', label: 'FAQs' },
];

export const FLOOR_DIV_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the difference between division and floor division?',
    answer:
      'Regular division returns the exact quotient (possibly fractional). Floor division returns the greatest integer less than or equal to that quotient.',
  },
  {
    question: 'When do floor and regular division give the same answer?',
    answer:
      'When a/b is already an integer, ⌊a/b⌋ equals a/b.',
  },
  {
    question: 'Why is it called floor division?',
    answer:
      'It applies the mathematical floor function ⌊x⌋ — the greatest integer ≤ x — to the quotient.',
  },
  {
    question: 'How do I perform floor division with negative numbers?',
    answer:
      'Floor always moves toward −∞. Example: ⌊−7/3⌋ = −3, while truncation toward zero would give −2.',
  },
  {
    question: 'What is the floor division of 9/2?',
    answer: '⌊9/2⌋ = ⌊4.5⌋ = 4.',
  },
  {
    question: 'What is the remainder in floor division?',
    answer: 'r = a − q·b where q = ⌊a/b⌋, so a = q·b + r.',
  },
  {
    question: 'Can the divisor be negative?',
    answer:
      'Yes, as long as it is nonzero. Remainder then lies in (b, 0] when b < 0.',
  },
  {
    question: 'What happens when the divisor is zero?',
    answer: 'Division by zero is undefined — the calculator rejects b = 0.',
  },
  {
    question: 'What is the floor division operator in Python?',
    answer: 'Python uses //, which is true floor division for integers and floats.',
  },
  {
    question: 'Is floor division the same as integer division?',
    answer:
      'Not always. C, C++, Java, and JavaScript BigInt truncate toward zero for negatives; Python // floors.',
  },
  {
    question: 'Can floor division work with decimal numbers?',
    answer:
      'Yes. This calculator floors the exact rational a/b for decimals via scaled arithmetic, then reports remainder a − q·b.',
  },
  {
    question: 'What is the relationship between floor division and modulo?',
    answer:
      'With floor quotient q, the matching remainder satisfies a = q·b + r and follows the divisor’s sign convention used here.',
  },
];
