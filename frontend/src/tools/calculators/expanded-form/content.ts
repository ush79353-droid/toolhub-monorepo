import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EX_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ex-what', label: 'What is expanded form?' },
  { id: 'ex-whole', label: 'Whole numbers' },
  { id: 'ex-decimals', label: 'Decimals' },
  { id: 'ex-exp', label: 'With exponents' },
  { id: 'ex-examples', label: 'Examples' },
  { id: 'ex-how', label: 'How to use this calculator' },
  { id: 'ex-faq', label: 'FAQs' },
];

export const EX_FAQS: readonly FAQItem[] = [
  {
    question: 'What is expanded form?',
    answer:
      'Writing a number as the sum of each digit times its place value — for example 371 = 300 + 70 + 1.',
  },
  {
    question: 'How do you write 371 in expanded form?',
    answer: '371 = 300 + 70 + 1.',
  },
  {
    question: 'What is 4,521 in expanded form?',
    answer: '4521 = 4000 + 500 + 20 + 1.',
  },
  {
    question: 'What is 0.75 in expanded form?',
    answer: '0.75 = 0.7 + 0.05.',
  },
  {
    question: 'What is expanded form with exponents?',
    answer:
      'The same place values written with powers of ten, e.g. 348 = 3×10^2 + 4×10^1 + 8×10^0.',
  },
  {
    question: 'What is the difference between standard form and expanded form?',
    answer:
      'Standard form is the usual numeral (like 583). Expanded form shows the place-value sum (500 + 80 + 3).',
  },
  {
    question: 'How do you write a number with zeros in expanded form?',
    answer:
      'Omit zero place values from the sum (50307 = 50000 + 300 + 7) but keep them in the place-value table.',
  },
  {
    question: 'Can decimals be written in expanded form?',
    answer:
      'Yes — use tenths, hundredths, thousandths, and so on (8.46 = 8 + 0.4 + 0.06).',
  },
  {
    question: 'What is the expanded form of 1000?',
    answer:
      '1000 = 1000. Other digit positions are zero and are omitted from the sum.',
  },
  {
    question: 'How does an expanded form calculator work?',
    answer:
      'It reads each digit from your input, assigns a place value, builds the sum, and verifies by reconstructing the number.',
  },
];
