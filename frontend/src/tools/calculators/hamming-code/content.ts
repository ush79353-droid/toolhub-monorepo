import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'hc-what', label: 'What is Hamming Code?' },
  { id: 'hc-works', label: 'How Hamming Code works' },
  { id: 'hc-formula', label: 'Hamming Code formula' },
  { id: 'hc-positions', label: 'Parity bit positions' },
  { id: 'hc-encode', label: 'How to encode Hamming Code' },
  { id: 'hc-detect', label: 'How to detect an error' },
  { id: 'hc-correct', label: 'How to correct a single-bit error' },
  { id: 'hc-example', label: 'Hamming Code example' },
  { id: 'hc-limits', label: 'Hamming Code limitations' },
  { id: 'hc-faq', label: 'FAQs' },
];

export const HC_FAQS: readonly FAQItem[] = [
  {
    question: 'What is Hamming Code?',
    answer:
      'Hamming Code is an error-correcting code that adds parity bits at power-of-two positions so a receiver can detect and correct single-bit errors in a binary codeword.',
  },
  {
    question: 'How does Hamming Code work?',
    answer:
      'Parity bits cover overlapping position groups. On receive, each parity check contributes a syndrome bit; the syndrome’s decimal value is the 1-based error position (or zero if no single-bit error).',
  },
  {
    question: 'How many parity bits are required?',
    answer:
      'Choose the smallest r such that 2^r ≥ m + r + 1, where m is the number of data bits. For m=4, r=3 (Hamming 7,4).',
  },
  {
    question: 'Can Hamming Code correct multiple errors?',
    answer:
      'Ordinary Hamming Code corrects single-bit errors. Extended Hamming with overall parity (SECDED) can detect double-bit errors but not correct them.',
  },
  {
    question: 'What is a syndrome in Hamming Code?',
    answer:
      'The syndrome is the pattern of failed parity checks. Interpreted as a binary integer, it points to the erroneous bit position.',
  },
  {
    question: 'What is the difference between Hamming Code and parity checking?',
    answer:
      'A single overall parity bit can detect (but not locate) an odd number of bit flips. Hamming uses multiple positional parity bits to locate and correct one flip.',
  },
  {
    question: 'What is Hamming (7,4) Code?',
    answer:
      'Four data bits plus three parity bits form a 7-bit codeword—the classic small Hamming block used in textbooks and this calculator’s default example.',
  },
  {
    question: 'What happens when no error is detected?',
    answer:
      'All parity checks pass and the syndrome is zero. The extracted data bits match the encoded payload (for a valid codeword).',
  },
  {
    question: 'Can Hamming Code detect two-bit errors?',
    answer:
      'Standard Hamming may mis-correct under two-bit errors. SECDED adds overall parity so a nonzero syndrome with overall parity “OK” flags a double error.',
  },
  {
    question: 'Where is Hamming Code used?',
    answer:
      'Historically in computer memory (ECC DRAM variants), deep-space links, and other digital channels that need lightweight single-error correction.',
  },
];
