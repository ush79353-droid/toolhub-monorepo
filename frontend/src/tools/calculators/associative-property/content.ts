import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ap-what', label: 'What is the associative property?' },
  { id: 'ap-when', label: 'When can we use it?' },
  { id: 'ap-examples', label: 'Addition and multiplication examples' },
  { id: 'ap-how', label: 'Using this calculator' },
  { id: 'ap-vs', label: 'Associative vs. commutative' },
  { id: 'ap-not', label: 'Subtraction and division' },
  { id: 'ap-faq', label: 'FAQs' },
];

export const AP_FAQS: readonly FAQItem[] = [
  {
    question:
      'What is the difference between associative property and commutative property?',
    answer:
      'Associative changes grouping: (a+b)+c = a+(b+c). Commutative changes order: a+b = b+a.',
  },
  {
    question: 'Are associative properties true for all integers?',
    answer:
      'Yes for addition and multiplication of integers (and reals). Both sides match.',
  },
  {
    question: 'How do I use the associative property?',
    answer:
      'Regroup addends or factors without changing their order to make a calculation easier.',
  },
  {
    question: 'Does the associative property work for subtraction?',
    answer:
      'No in general. (10−5)−2 = 3 but 10−(5−2) = 7.',
  },
  {
    question: 'Does the associative property work for division?',
    answer:
      'No in general. (24÷6)÷2 = 2 but 24÷(6÷2) = 8.',
  },
  {
    question: 'Can you use the associative property with zero?',
    answer:
      'Yes. Example: (5+0)+2 = 5+(0+2) = 7; (5×0)×10 = 5×(0×10) = 0.',
  },
  {
    question: 'Is multiplication associative?',
    answer: 'Yes. (2×3)×4 = 2×(3×4) = 24.',
  },
  {
    question: 'Is addition associative?',
    answer: 'Yes. (2+3)+4 = 2+(3+4) = 9.',
  },
  {
    question: 'What is the formula for the associative property?',
    answer:
      '(a+b)+c = a+(b+c) and (a×b)×c = a×(b×c).',
  },
  {
    question: 'How does the associative property make calculations easier?',
    answer:
      'Convenient regrouping can create nicer intermediate totals (for example pairing numbers that sum to 10).',
  },
  {
    question: 'Can negative numbers be used with the associative property?',
    answer: 'Yes. Example: (−2+5)+(−3) = −2+(5+(−3)) = 0.',
  },
  {
    question: 'Can decimals be used with the associative property?',
    answer: 'Yes. Example: (1.5+2.5)+3.5 = 1.5+(2.5+3.5) = 7.5.',
  },
];
