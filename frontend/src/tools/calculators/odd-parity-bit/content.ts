import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ODD_PARITY_BIT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'even-vs-odd', label: 'Even Parity vs. Odd Parity' },
  {
    id: 'how-to-use',
    label: 'How to Use Our Odd Parity Generator/Checker?',
  },
  {
    id: 'related',
    label: 'Other Even and Odd Parity Checkers and Generators',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const ODD_PARITY_BIT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate an odd parity bit?',
    answer:
      'Count the number of 1s in the binary message. If that count is even, the odd parity bit is 1; if odd, the odd parity bit is 0. Insert the bit at the selected position so the final total number of 1s is odd.',
  },
  {
    question: 'What is the odd parity bit of 110011?',
    answer:
      '110011 contains four 1s. Four is even, so the odd parity bit is 1. Appended at the end: 1100111 (five 1s, odd).',
  },
  {
    question: 'What is the difference between odd and even parity?',
    answer:
      'Odd parity requires an odd total number of 1s (including the parity bit). Even parity requires an even total. The generated bits are opposites for the same payload.',
  },
  {
    question: 'Can odd parity detect transmission errors?',
    answer:
      'Yes. It detects any odd number of bit flips, but it cannot reliably detect an even number of bit flips.',
  },
  {
    question: 'Can parity bits correct errors?',
    answer:
      'No. A basic parity bit detects certain errors but does not identify or correct the corrupted bit.',
  },
  {
    question: 'What happens if the binary message contains no 1s?',
    answer:
      'Zero ones is even, so the odd parity bit must be 1 (for example 0000 → 00001 when appended).',
  },
  {
    question: 'Can I use odd parity with any binary message length?',
    answer:
      'Yes, within the calculator’s length limit, as long as the message and parity position are valid.',
  },
  {
    question: 'What is the purpose of the parity bit position?',
    answer:
      'It determines where the parity bit is inserted (Generate) or which existing bit is treated as the parity bit (Check). Sender and receiver must agree on the position. This tool uses 1-based left-to-right indexing.',
  },
];
