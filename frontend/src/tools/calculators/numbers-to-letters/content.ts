import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NTL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'ntl-what',
    label: 'What is a numbers to letters code?',
  },
  { id: 'ntl-a1z26', label: 'Basic A1Z26 cipher' },
  { id: 'ntl-a0z25', label: 'Zero-based indexing' },
  { id: 'ntl-reverse', label: 'Reverse alphabet' },
  { id: 'ntl-ascii', label: 'ASCII / Unicode' },
  { id: 'ntl-hex', label: 'Hex ASCII / Unicode' },
  { id: 'ntl-binary', label: 'Binary ASCII / Unicode' },
  { id: 'ntl-t9', label: 'Telephone keypad mapping' },
  { id: 'ntl-periodic', label: 'Periodic table notation' },
  { id: 'ntl-use', label: 'How to use the converter' },
  { id: 'ntl-faq', label: 'FAQs' },
];

export const NTL_FAQS: readonly FAQItem[] = [
  {
    question: 'How can I convert numbers to letters?',
    answer:
      'Choose an encoding such as A1Z26 (1=A…26=Z), paste your numbers, and read the live output. Other modes include A0Z25, reverse alphabet, ASCII, hex, binary, T9, and periodic symbols.',
  },
  {
    question: 'How can I dial numbers with alphabets?',
    answer:
      'Phone keypads map 2–9 to letter groups (ABC, DEF, …). Enter those digits in T9 mode to see letter sets and combinations—not a single guaranteed word.',
  },
  {
    question:
      'What does 01001000 01100101 01101100 01101100 01101111 mean in binary?',
    answer:
      'Those are 8-bit ASCII/UTF-8 bytes for H, e, l, l, o — decoding to “Hello”.',
  },
  {
    question: 'What is the origin of the A1Z26 cipher?',
    answer:
      'A1Z26 is a simple alphabet-position substitution (A=1…Z=26) used in puzzles and teaching. It is not a secure cipher.',
  },
  {
    question: 'What is A0Z25?',
    answer:
      'Zero-based indexing where A=0 and Z=25—common in programming. It differs from A1Z26 by one for every letter.',
  },
  {
    question: 'What is the difference between ASCII and Unicode?',
    answer:
      'ASCII originally defined 128 characters. Unicode covers virtually all scripts. This converter’s hex/binary modes decode UTF-8 byte sequences; decimal ASCII mode accepts bytes 0–255.',
  },
  {
    question: 'How do I convert hexadecimal numbers into letters?',
    answer:
      'Select Hex ASCII and enter space-separated hex bytes (e.g. 48 65 6C 6C 6F → Hello). Invalid UTF-8 shows an error.',
  },
  {
    question: 'How do I convert binary numbers into text?',
    answer:
      'Select Binary ASCII and enter 8-bit groups like 01001000. They are decoded as UTF-8 bytes.',
  },
  {
    question: 'Can I convert numbers into uppercase letters?',
    answer:
      'Yes—use the Letter case control (Uppercase / Lowercase / As decoded) for alphabet-style methods.',
  },
  {
    question: 'Can I convert letters back into numbers?',
    answer:
      'Use the companion Letters to Numbers Converter for the reverse direction.',
  },
  {
    question: 'What is the T9 keypad system?',
    answer:
      'Classic multi-tap predictive text: each key 2–9 stands for several letters. Decoding digits alone cannot uniquely restore a word.',
  },
  {
    question: 'Can numbers represent words in different encoding systems?',
    answer:
      'Yes—the same digits can mean different letters under A1Z26, reverse alphabet, ASCII, or T9. Always pick the matching method.',
  },
];
