import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HAMMING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'hd-what', label: 'What is the Hamming distance?' },
  { id: 'hd-where', label: 'Where do we use the Hamming distance?' },
  { id: 'hd-how', label: 'How to calculate the Hamming distance?' },
  { id: 'hd-visualize', label: 'How to visualize the Hamming distance?' },
  { id: 'hd-faq', label: 'FAQs' },
];

export const HAMMING_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the Hamming distance?',
    answer:
      'It is the number of positions at which two equal-length strings differ. For binary messages, that means counting bit flips between the two strings.',
  },
  {
    question: 'How do I calculate the Hamming distance?',
    answer:
      'Align the strings, compare each corresponding character or bit, and count mismatches. In decimal mode this calculator first converts both integers to binary and pads to equal width.',
  },
  {
    question: 'Can I calculate Hamming distance between decimal numbers?',
    answer:
      'Yes. Convert each non-negative integer to binary, pad the shorter representation with leading zeros so both have the same width, then count differing bits.',
  },
  {
    question: 'Can two strings have different lengths?',
    answer:
      'The standard Hamming distance is defined for equal-length strings. Binary mode rejects unequal lengths. Decimal mode equalizes width after binary conversion.',
  },
  {
    question: 'What is the Hamming distance between 101 and 111?',
    answer:
      'Compare 101 and 111: only the middle bit differs, so the distance is 1.',
  },
  {
    question: 'What is the maximum Hamming distance?',
    answer:
      'For two binary strings of length n, the maximum distance is n (every position differs).',
  },
  {
    question: 'Why is Hamming distance important?',
    answer:
      'It underpins error detection and correction, coding theory, and information theory by measuring how many bit changes separate two messages.',
  },
];
