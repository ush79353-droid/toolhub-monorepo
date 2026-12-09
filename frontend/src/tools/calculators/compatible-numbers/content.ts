import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cn-what', label: 'What are compatible numbers?' },
  { id: 'cn-add', label: 'Compatible numbers for addition' },
  { id: 'cn-sub', label: 'Compatible numbers for subtraction' },
  { id: 'cn-mul', label: 'Compatible numbers for multiplication' },
  { id: 'cn-div', label: 'Compatible numbers for division' },
  { id: 'cn-using', label: 'Using the calculator' },
  { id: 'cn-benefits', label: 'Benefits' },
  { id: 'cn-faq', label: 'FAQs' },
];

export const CN_FAQS: readonly FAQItem[] = [
  {
    question: 'What are compatible numbers?',
    answer:
      'Numbers that are easy to calculate with mentally — usually nearby convenient values used for estimation.',
  },
  {
    question: 'What are compatible numbers for adding 48 and 32?',
    answer: '50 + 30 = 80 is a common compatible pair (exact sum is also 80).',
  },
  {
    question: 'What are compatible numbers for subtracting 97 and 48?',
    answer: '100 − 50 = 50 estimates 97 − 48 = 48.',
  },
  {
    question: 'What are compatible numbers for multiplying 49 and 21?',
    answer: '50 × 20 = 1000 estimates 49 × 21 = 1029.',
  },
  {
    question: 'What are compatible numbers for dividing 198 by 9?',
    answer: '180 ÷ 9 = 20 estimates 198 ÷ 9 = 22.',
  },
  {
    question: 'Are compatible numbers the same as rounded numbers?',
    answer:
      'They often come from rounding, but the pair is chosen for mental ease and a useful estimate — not always nearest rounding alone.',
  },
  {
    question: 'Why do we use compatible numbers?',
    answer:
      'For quick estimation, mental arithmetic, and checking whether an exact answer is reasonable.',
  },
  {
    question: 'Can compatible numbers give an exact answer?',
    answer:
      'Sometimes the estimate matches the exact result; often it is only close. Always compare both.',
  },
  {
    question: 'How do I choose compatible numbers?',
    answer:
      'Pick nearby multiples of 5, 10, 25, 50, or 100 that make the operation easy for the chosen arithmetic.',
  },
  {
    question:
      'What is the difference between compatible numbers and equivalent numbers?',
    answer:
      'Compatible numbers simplify estimation. Equivalent numbers preserve the exact value or relationship.',
  },
  {
    question: 'Can I use compatible numbers with decimals?',
    answer:
      'Yes — approximate decimals with nearby convenient decimals or integers, then estimate.',
  },
  {
    question: 'How accurate are compatible number estimates?',
    answer:
      'Accuracy depends on how far the compatible values are from the originals and on the operation.',
  },
];
