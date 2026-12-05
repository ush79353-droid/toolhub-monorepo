import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { binaryToDecimal, decodeBinaryExample } from './calculation';

const uanada = decodeBinaryExample(
  '01010101 01000001 01001110 01000001 01000100 01000001'
);

export const BTT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'btt-use',
    label:
      'How to use this binary-to-text converter — Switch from binary to letters',
  },
  { id: 'btt-bits', label: 'Binary representation explanation' },
  { id: 'btt-faq', label: 'FAQs' },
];

export const BTT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert from binary to text?',
    answer: `Split the input into 8-bit bytes, convert each byte to decimal, then decode the byte sequence with your encoding (usually UTF-8). Example: 01001000 01101001 → ${binaryToDecimal('01001000')} ${binaryToDecimal('01101001')} → Hi.`,
  },
  {
    question: 'How do I convert from binary to number?',
    answer:
      'Use positional powers of two from the right. Example: 0101 = 0×8 + 1×4 + 0×2 + 1×1 = 5.',
  },
  {
    question:
      'What does 01010101 01000001 01001110 01000001 01000100 01000001 mean?',
    answer: `Decoded as UTF-8/ASCII letters: ${uanada || 'UANADA'} (bytes 85 65 78 65 68 65).`,
  },
  {
    question: 'How do I express 00101 (binary) as text?',
    answer:
      '00101 is five bits (decimal 5), not a complete 8-bit byte. As an 8-bit value 00000101 it is ASCII control ENQ (enquiry), not a printable letter. Pad to 8 bits before treating input as text bytes.',
  },
  {
    question: 'What is the difference between ASCII and UTF-8?',
    answer:
      'ASCII is a 7-bit set (0–127). UTF-8 is a variable-length Unicode encoding that is ASCII-compatible for those first 128 values and can represent virtually all languages and emoji with multi-byte sequences.',
  },
  {
    question: 'Why does my binary input show an error?',
    answer:
      'Common causes: digits other than 0/1, groups that are not exactly 8 bits, continuous strings whose length is not a multiple of 8, bytes outside ASCII when ASCII is selected, or malformed UTF-8 multi-byte sequences.',
  },
];
