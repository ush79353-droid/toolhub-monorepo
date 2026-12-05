import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pb-error', label: 'What is an error?' },
  { id: 'pb-detect', label: 'Error detection and correction' },
  { id: 'pb-what', label: 'What is a parity bit?' },
  { id: 'pb-calc', label: 'How to calculate odd or even parity' },
  { id: 'pb-detect-bits', label: 'Parity bits for error detection' },
  { id: 'pb-use', label: 'How to use our parity bit calculator' },
  { id: 'pb-final', label: 'A final bit on parity bits' },
  { id: 'pb-faq', label: 'FAQs' },
];

export const PB_FAQS: readonly FAQItem[] = [
  {
    question: 'What are parity bits used for?',
    answer:
      'They help detect certain binary transmission or storage errors by enforcing an even or odd count of 1-bits in a message.',
  },
  {
    question: 'What is a parity bit?',
    answer:
      'An extra binary digit appended (or stored) so the total number of 1-bits becomes even or odd, according to the chosen scheme.',
  },
  {
    question: 'How do I calculate the parity bit of a message?',
    answer:
      'Count the 1-bits. For even parity, P = ones % 2. For odd parity, P = 1 − (ones % 2). Append P to the data.',
  },
  {
    question: 'How do I calculate parity bits?',
    answer:
      '1) Write the data bits. 2) Count ones. 3) Choose even or odd. 4) Compute P. 5) Form data‖P. 6) Optionally re-count ones to verify.',
  },
  {
    question: 'What is even parity?',
    answer:
      'A scheme where the protected message must contain an even number of 1-bits, including the parity bit.',
  },
  {
    question: 'What is odd parity?',
    answer:
      'A scheme where the protected message must contain an odd number of 1-bits, including the parity bit.',
  },
  {
    question: 'What is the difference between even and odd parity?',
    answer:
      'They target opposite parity of the 1-count. The bit values of P are complements of each other for the same data.',
  },
  {
    question: 'How does parity detect errors?',
    answer:
      'The receiver recounts ones. If the parity condition fails, an odd number of bit flips (including a flipped P) has occurred since encoding.',
  },
  {
    question: 'Can parity detect multiple-bit errors?',
    answer:
      'It detects odd-count multi-bit errors. Even-count flips leave the parity looking valid, so they can go unnoticed.',
  },
  {
    question: 'Can parity correct errors?',
    answer:
      'A single parity bit cannot locate which bit flipped, so it cannot correct—only detect (under the odd-flip assumption).',
  },
  {
    question: 'What happens if a parity bit is incorrect?',
    answer:
      'Verification fails and the receiver flags a parity error. The data may still be wrong even if parity later looks fine after further flips.',
  },
  {
    question: 'What is the difference between a parity bit and a checksum?',
    answer:
      'Parity is a one-bit even/odd check. Checksums/CRCs use wider arithmetic or polynomials and generally detect more error patterns.',
  },
  {
    question: 'What is the limitation of a single parity bit?',
    answer:
      'No error location, no correction, and blind spots for even-numbered bit flips. Use stronger codes when integrity requirements are higher.',
  },
];
