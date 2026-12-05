import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HTT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'htt-use',
    label: 'How to use this calculator for HEX-to-text conversion',
  },
  { id: 'htt-convert', label: 'How do I convert from HEX to text?' },
  { id: 'htt-ff', label: 'What does hexadecimal FF mean?' },
  {
    id: 'htt-0d',
    label: 'What is the ASCII equivalent of the 0D HEX code?',
  },
  { id: 'htt-after-ff', label: 'What comes after the FF hexadecimal?' },
  { id: 'htt-encoding', label: 'Character encoding explained' },
  { id: 'htt-binary', label: 'Hexadecimal and binary' },
  { id: 'htt-faq', label: 'FAQs' },
];

export const HTT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert from hex to text?',
    answer:
      'Group hexadecimal digits into pairs (bytes), convert each pair to a decimal byte value, then decode the byte sequence with the matching character encoding—usually UTF-8. Example: 48 69 → bytes 72 105 → “Hi”.',
  },
  {
    question: 'What does the hexadecimal FF mean?',
    answer:
      'FF hex equals 255 decimal—a byte with all eight bits set. It is not a printable ASCII character; meaning depends on the selected encoding (for example Latin-1 maps it to ÿ).',
  },
  {
    question: 'What is the ASCII equivalent of the 0D hex code?',
    answer:
      '0D hex is decimal 13—ASCII Carriage Return (CR). It is a control character used in line endings (often with Line Feed 0A), not a visible glyph.',
  },
  {
    question: 'What comes after the FF hexadecimal?',
    answer:
      'FF is 255 decimal. The next integer is 256 decimal, written as 100 in hexadecimal. Then 101 (257), 102 (258), and so on.',
  },
  {
    question: 'What is the difference between HEX and ASCII?',
    answer:
      'Hexadecimal is a base-16 number system for writing byte values. ASCII is a character set that assigns meanings to byte values 0–127. Hex can represent ASCII bytes, but hex itself is not a character encoding.',
  },
  {
    question: 'Can HEX represent Unicode text?',
    answer:
      'Yes. Unicode characters are stored as encoded byte sequences—commonly UTF-8. Multibyte characters (accented letters, CJK, emoji) appear as several hex pairs.',
  },
  {
    question: 'Why does my HEX code produce unreadable text?',
    answer:
      'Common causes: wrong encoding selection, binary/non-text data, control characters, incomplete pairs, or malformed multibyte sequences (especially UTF-8/UTF-16).',
  },
  {
    question: 'What is the default encoding?',
    answer:
      'UTF-8 Unicode—the most common encoding for web and modern text. Change it only when you know the bytes were produced with another encoding.',
  },
  {
    question: 'Why must HEX input contain an even number of digits?',
    answer:
      'One byte is eight bits, written as exactly two hexadecimal digits. An odd count means an incomplete final byte.',
  },
  {
    question: 'Can I convert HEX to ASCII?',
    answer:
      'When each byte is in 0–127 and you select ASCII (or UTF-8 for those same bytes), the converter yields the corresponding ASCII text. Bytes above 127 are rejected in ASCII mode.',
  },
];
