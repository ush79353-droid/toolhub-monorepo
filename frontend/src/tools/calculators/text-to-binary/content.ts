import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const T2B_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 't2b-how', label: 'How to use this converter' },
  { id: 't2b-what', label: 'What is binary code?' },
  { id: 't2b-work', label: 'How conversion works' },
  { id: 't2b-manual', label: 'Convert manually' },
  { id: 't2b-enc', label: 'Character encoding' },
  { id: 't2b-ascii', label: 'ASCII and binary' },
  { id: 't2b-numbers', label: 'Binary of numbers' },
  { id: 't2b-faq', label: 'FAQs' },
];

export const T2B_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert text to binary?',
    answer:
      'Encode the text into bytes (usually UTF-8), then write each byte as eight bits (0/1). This tool does that live as you type.',
  },
  {
    question: 'How do I convert the letter a into binary code?',
    answer:
      'In UTF-8/ASCII, “a” is decimal 97 → 01100001.',
  },
  {
    question: 'How do I convert a number to binary?',
    answer:
      'Converting the numeric value 5 gives 101 (or 00000101 in eight bits). Converting the text character “5” gives 00110101. They are different.',
  },
  {
    question: 'How do I express 5 in binary?',
    answer:
      'As a number: 101 (eight-bit 00000101). As the character “5” in UTF-8: 00110101.',
  },
  {
    question: 'What is the difference between binary and ASCII?',
    answer:
      'Binary is the base-2 number system. ASCII is a character encoding that maps characters to numbers, which can then be written in binary.',
  },
  {
    question: 'Can emojis be converted into binary?',
    answer:
      'Yes under UTF-8/UTF-16. Emojis often need multiple bytes—for example 😊 is four UTF-8 bytes.',
  },
  {
    question: 'Why does one character sometimes require more than eight bits?',
    answer:
      'UTF-8 can use up to four bytes per character. Each byte is still eight bits, so you see multiple 8-bit groups.',
  },
  {
    question: 'What is UTF-8 encoding?',
    answer:
      'A variable-length Unicode encoding: ASCII stays one byte; many other characters use two to four bytes.',
  },
  {
    question: 'What is the difference between UTF-8 and UTF-16?',
    answer:
      'UTF-8 uses 1–4 bytes per character. UTF-16 uses 16-bit code units (two or four bytes) with an explicit byte order. This tool never adds a BOM.',
  },
  {
    question: 'How do I convert binary back into text?',
    answer:
      'Group bits into bytes, then decode with the same encoding used to create them—try the Binary to Text Converter.',
  },
];

export const ASCII_BINARY_SAMPLES: readonly {
  ch: string;
  decimal: number;
  binary: string;
}[] = [
  { ch: 'A', decimal: 65, binary: '01000001' },
  { ch: 'B', decimal: 66, binary: '01000010' },
  { ch: 'C', decimal: 67, binary: '01000011' },
  { ch: 'a', decimal: 97, binary: '01100001' },
  { ch: 'b', decimal: 98, binary: '01100010' },
  { ch: 'c', decimal: 99, binary: '01100011' },
];
