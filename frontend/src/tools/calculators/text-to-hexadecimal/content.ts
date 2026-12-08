import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const T2H_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 't2h-how', label: 'How to use this converter' },
  { id: 't2h-what', label: 'What is hexadecimal?' },
  { id: 't2h-work', label: 'How conversion works' },
  { id: 't2h-enc', label: 'Character encoding' },
  { id: 't2h-examples', label: 'Examples' },
  { id: 't2h-manual', label: 'Convert manually' },
  { id: 't2h-table', label: 'Character reference' },
  { id: 't2h-faq', label: 'FAQs' },
];

export const T2H_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert text to hexadecimal?',
    answer:
      'Encode the text with a character encoding (usually UTF-8) to get bytes, then write each byte as two hex digits (0–9, A–F). This tool does that live as you type.',
  },
  {
    question: 'How do I convert the word Hello into hex?',
    answer:
      'In UTF-8 with spaces: 48 65 6C 6C 6F — the bytes for H, e, l, l, o.',
  },
  {
    question: 'What is the hexadecimal value of the alphabet letters?',
    answer:
      'In ASCII/UTF-8, A–Z are 41–5A and a–z are 61–7A. See the character reference table below.',
  },
  {
    question: 'Is hexadecimal a base-16 system?',
    answer:
      'Yes. Digits are 0–9 and A–F. Each hex digit is four bits; two hex digits make one byte.',
  },
  {
    question: 'What is the difference between UTF-8 and UTF-16?',
    answer:
      'UTF-8 uses one to four bytes per character. UTF-16 uses 16-bit code units (two or four bytes) with an explicit byte order. This tool never adds a BOM.',
  },
  {
    question: 'Can I convert emojis to hexadecimal?',
    answer:
      'Yes under UTF-8/UTF-16. Emojis are supplementary characters—for example 😊 is F0 9F 98 8A in UTF-8.',
  },
  {
    question: 'Why does one character sometimes produce multiple hexadecimal values?',
    answer:
      'Many Unicode characters need more than one byte in UTF-8 (or a surrogate pair in UTF-16), so you see multiple byte pairs.',
  },
  {
    question: 'What is the difference between text-to-hex and hex-to-text conversion?',
    answer:
      'Text-to-hex encodes text into bytes and shows hex. Hex-to-text takes hex bytes and decodes them with a matching encoding to recover text.',
  },
];

export const ASCII_UPPER: readonly { ch: string; hex: string }[] = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
].map((ch, i) => ({ ch, hex: (0x41 + i).toString(16).toUpperCase() }));

export const ASCII_LOWER: readonly { ch: string; hex: string }[] = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
  'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
].map((ch, i) => ({ ch, hex: (0x61 + i).toString(16).toUpperCase() }));
