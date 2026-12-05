import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CCS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-caesar', label: 'What Is a Caesar Cipher?' },
  {
    id: 'how-encode-works',
    label: 'How Does the Caesar Cipher Work?',
  },
  {
    id: 'how-decode-works',
    label: 'Caesar Cipher Decoder Example',
  },
  {
    id: 'caesar-wheel',
    label: 'The Caesar Wheel — A Hands-On Solver',
  },
  {
    id: 'how-to-use',
    label: 'How to Use the Caesar Cipher Shifter',
  },
  { id: 'caesar-faq', label: 'FAQs' },
];

export const CCS_FAQS: readonly FAQItem[] = [
  {
    question: 'How can I decode a Caesar cipher?',
    answer:
      'Shift each encrypted letter backward by the same k used to encode. Example: KHOOR with shift 3 → HELLO. This tool’s Decode mode applies D(x)=(x−k) mod 26 for Latin.',
  },
  {
    question: 'How do I encode a Caesar cipher?',
    answer:
      'Replace each letter with the letter k positions ahead in the alphabet, wrapping after Z. Example: HELLO with shift 3 → KHOOR.',
  },
  {
    question: 'Is Caesar cipher symmetric or asymmetric?',
    answer:
      'It is a symmetric substitution cipher: the same secret shift is used for encryption and decryption (direction reversed). It is not public-key cryptography.',
  },
  {
    question: 'What is the shift value in a Caesar cipher?',
    answer:
      'The shift (order) value k is how many alphabet positions each letter moves. Historically Julius Caesar is associated with k=3; this tool defaults to 7.',
  },
  {
    question: 'What happens if the shift value is greater than 26?',
    answer:
      'Shifts repeat every N letters. For Latin N=26, shift 29 ≡ 3 and shift 26 ≡ 0 (unchanged).',
  },
  {
    question: 'Can a Caesar cipher use negative shift values?',
    answer:
      'Yes. Negative k shifts backward. The engine normalizes with ((k % N)+N)% N so indexes stay valid.',
  },
  {
    question: 'Does the Caesar cipher change spaces and punctuation?',
    answer:
      'This implementation leaves spaces, punctuation, digits, and newlines unchanged—only alphabet letters are shifted.',
  },
  {
    question: 'What is the most common Caesar cipher shift?',
    answer:
      'A shift of 3 is the classic historical example. Any integer shift is valid; educational tools often also demonstrate 7 or 13 (ROT13).',
  },
  {
    question: 'How many possible Caesar cipher shifts are there?',
    answer:
      'For a 26-letter alphabet there are 26 rotations including the identity (shift 0). Brute-forcing all shifts is trivial.',
  },
  {
    question: 'Is the Caesar cipher secure?',
    answer:
      'No. The tiny key space makes exhaustive search easy. Use it for education and puzzles only—never to protect sensitive data.',
  },
  {
    question: 'Can I decode a Caesar cipher without knowing the shift value?',
    answer:
      'You can try all 26 shifts or use frequency analysis. This calculator requires you to enter a shift for normal encode/decode.',
  },
  {
    question: 'Does the Caesar cipher preserve uppercase and lowercase letters?',
    answer:
      'In “Latin — preserve case” mode, yes. Lowercase-only and uppercase-only modes shift only that case’s letters and leave the other case unchanged.',
  },
];
