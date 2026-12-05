import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LTN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'ltn-patterns',
    label: 'How to convert letters to numbers: different patterns explained',
  },
  { id: 'ltn-a1z26', label: 'The A1Z26 cipher' },
  { id: 'ltn-a0z25', label: 'Zero-based indexing' },
  { id: 'ltn-reversed', label: 'Reversed alphabet' },
  { id: 'ltn-ascii', label: 'ASCII / Unicode' },
  { id: 'ltn-hex', label: 'Hex ASCII / Unicode' },
  { id: 'ltn-binary', label: 'Binary ASCII / Unicode' },
  { id: 'ltn-t9', label: 'Telephone letters to numbers' },
  { id: 'ltn-use', label: 'How the converter works' },
  { id: 'ltn-faq', label: 'FAQs' },
];

export const LTN_FAQS: readonly FAQItem[] = [
  {
    question: 'How can I convert a letter into a number?',
    answer:
      'Use alphabet position (A1Z26 or A0Z25), a reversed alphabet map, ASCII/hex/binary code units, or telephone keypad digits—each system has a different purpose.',
  },
  {
    question: 'How do I call numbers that are written with letters?',
    answer:
      'Classic phone keypads map 2=ABC … 9=WXYZ (T9). This converter turns letters into those digits; reverse mode shows letter sets because digits are ambiguous.',
  },
  {
    question: 'How does the word CAT look in A1Z26 cipher?',
    answer: 'CAT = 3-1-20 (C=3, A=1, T=20).',
  },
  {
    question: 'How do I convert letters to binary?',
    answer:
      'Select Binary ASCII. Each character becomes an 8-bit code unit (e.g. A → 01000001). That is not the same as UTF-8 multibyte sequences for characters above 255.',
  },
  {
    question: 'What is the difference between A1Z26 and A0Z25?',
    answer:
      'A1Z26 starts at A=1 (Z=26). A0Z25 is zero-based: A=0 (Z=25). Same alphabet order, different starting index.',
  },
  {
    question: 'How do I convert letters into ASCII numbers?',
    answer:
      'Choose ASCII mode to emit decimal code units (A=65, a=97, space=32). Reverse mode parses space/comma-separated codes back to characters.',
  },
  {
    question: 'Can I convert numbers back into letters?',
    answer:
      'Yes for A1Z26, A0Z25, reversed alphabet, ASCII, hex, and binary when tokens are valid. T9 reverse expands digits to letter sets and is not unique.',
  },
  {
    question: 'What is the reversed alphabet code?',
    answer: 'A maps to 26 and Z to 1 (B=25, C=24, …). HELLO → 19-22-15-15-12.',
  },
  {
    question: 'What is the difference between ASCII and Unicode?',
    answer:
      'ASCII is historically a 7-bit set (0–127). Unicode assigns code points for virtually all scripts. This tool’s ASCII/hex/binary modes use 0–255 code units and reject higher characters.',
  },
  {
    question: 'Can I convert complete sentences?',
    answer:
      'Yes. Spaces can be preserved between words. Punctuation is passed through for alphabet methods and encoded for ASCII/hex/binary.',
  },
  {
    question: 'Are telephone keypad numbers unique to each letter?',
    answer:
      'No. Multiple letters share a digit (2=ABC, 7=PQRS, …). Digit sequences alone cannot uniquely identify a word without a dictionary or multi-tap rules.',
  },
];

export function alphabetTable(
  map: (i: number) => number
): { letter: string; number: number }[] {
  return Array.from({ length: 26 }, (_, i) => ({
    letter: String.fromCharCode(65 + i),
    number: map(i),
  }));
}
