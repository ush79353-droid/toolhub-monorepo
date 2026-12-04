import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EVEN_PARITY_BIT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-even-parity', label: 'What is even parity?' },
  {
    id: 'how-to-calculate',
    label: 'How to calculate an even parity bit',
  },
  {
    id: 'how-to-use',
    label: 'How to use our Even Parity Bit Calculator?',
  },
  {
    id: 'related',
    label: 'Other odd and even parity generators and checkers',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const EVEN_PARITY_BIT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the even parity bit for 1001011?',
    answer:
      '1001011 contains four 1s. Four is already even, so the generated even parity bit is 0. Appended, the message becomes 10010110.',
  },
  {
    question: 'What is the difference between even parity and odd parity?',
    answer:
      'Even parity requires the total number of 1s (including the parity bit) to be even. Odd parity requires that total to be odd. For even parity, the generated bit equals (count of 1s) MOD 2; for odd parity it is the opposite of that bit.',
  },
  {
    question: 'How do I check an even parity bit?',
    answer:
      'Count all 1s in the received binary message, including the parity bit. If the count is even, the message passes the even parity check; otherwise it fails.',
  },
  {
    question: 'Can even parity detect all transmission errors?',
    answer:
      'No. Even parity can detect an odd number of bit flips but cannot reliably detect an even number of bit flips, which can leave parity unchanged.',
  },
  {
    question:
      'What happens if a binary message already contains an even number of 1s?',
    answer: 'The generated even parity bit is 0.',
  },
  {
    question: 'Can I insert the parity bit at any position?',
    answer:
      'Yes, within the permitted range (Generate: 1 through length+1; Check: 1 through length). Sender and receiver must agree on the parity-bit position.',
  },
  {
    question: 'Is an even parity bit always 0?',
    answer:
      'No. It is 0 when the original number of 1s is even and 1 when that number is odd.',
  },
];
