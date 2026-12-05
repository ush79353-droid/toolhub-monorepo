import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ASCII_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ascii-what', label: 'What is ASCII?' },
  { id: 'ascii-table', label: 'ASCII character reference table' },
  { id: 'ascii-extended', label: 'Extended ASCII characters' },
  { id: 'ascii-control', label: 'ASCII control characters' },
  { id: 'ascii-use', label: 'How to use the ASCII Converter' },
  { id: 'ascii-faq', label: 'FAQs' },
];

export const ASCII_FAQS: readonly FAQItem[] = [
  {
    question: 'What is ASCII?',
    answer:
      'ASCII (American Standard Code for Information Interchange) is a character encoding that maps letters, digits, punctuation, and control codes to integer values 0–127. Computers store and transmit text using these numeric codes.',
  },
  {
    question: 'How do I convert text into ASCII?',
    answer:
      'Each character maps to a code. This tool shows that code in decimal, 8-bit binary, octal, or hexadecimal. Example: A → 65 (decimal), 01000001 (binary), 101 (octal), 41 (hex).',
  },
  {
    question: 'How do I convert ASCII back into text?',
    answer:
      'Enter numeric codes separated by spaces or commas, choose the input base (decimal, binary, octal, or hex), and decode. Example: 72 69 76 76 79 → HELLO.',
  },
  {
    question: 'What is the difference between ASCII and Unicode?',
    answer:
      'ASCII covers 128 characters (7-bit). Unicode assigns code points for virtually all writing systems and symbols. UTF-8 encodes Unicode as bytes and is ASCII-compatible for the 0–127 range.',
  },
  {
    question: 'Can ASCII represent all languages?',
    answer:
      'No. Standard ASCII is limited to English letters and basic symbols. Multilingual text needs Unicode (typically UTF-8). Extended 8-bit encodings cover more Latin characters but still not all languages.',
  },
  {
    question: 'What is the ASCII value of space?',
    answer:
      'Space is decimal 32, hexadecimal 20, octal 40, and binary 00100000.',
  },
  {
    question: 'What is the ASCII value of A?',
    answer:
      'Uppercase A is decimal 65, hexadecimal 41, octal 101, and binary 01000001.',
  },
  {
    question: 'What is the difference between decimal and hexadecimal ASCII?',
    answer:
      'They are the same character codes written in different bases. Decimal 65 and hex 41 both mean “A”. Binary and octal are additional ways to write the same integer.',
  },
];
