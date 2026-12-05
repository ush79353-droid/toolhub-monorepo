import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const B64_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'b64-what', label: 'What is Base64?' },
  {
    id: 'b64-how',
    label: 'How does Base64 encoding work in practice?',
  },
  { id: 'b64-padding', label: 'What about padding?' },
  {
    id: 'b64-use',
    label: 'How to use Base64 encoder and Base64 decoder',
  },
  { id: 'b64-faq', label: 'FAQs' },
];

export const B64_FAQS: readonly FAQItem[] = [
  {
    question: 'What does Base64 do?',
    answer:
      'Base64 converts binary data into a printable text representation using a 64-character alphabet (A–Z, a–z, 0–9, +, /) plus = for padding. It is useful for transferring binary safely in text channels.',
  },
  {
    question: 'How can I encode text into Base64?',
    answer:
      'Convert text to UTF-8 bytes, group into three-byte blocks, split into six-bit indices, map each index to a Base64 character, and add = padding when the final block is short. This tool does that in the browser.',
  },
  {
    question: 'Is Base64 a coding language?',
    answer:
      'No. Base64 is an encoding scheme for representing binary as text—not a programming language.',
  },
  {
    question: 'How do I write hello in Base64?',
    answer: 'Original text: hello. Base64 output: aGVsbG8=.',
  },
  {
    question: 'Is Base64 encryption?',
    answer:
      'No. Base64 is encoding, not encryption. Anyone can decode it without a secret key. Do not use it to hide sensitive data.',
  },
  {
    question: 'Why does Base64 end with equals signs?',
    answer:
      'Equals signs (=) are padding when the input byte length is not a multiple of three, so the final Base64 group still has four characters.',
  },
];

/** Full 64-char alphabet for the guide table (value → char). */
export const BASE64_ALPHABET_ROWS: readonly {
  left: number;
  leftChar: string;
  right: number;
  rightChar: string;
}[] = (() => {
  const alphabet =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const rows: {
    left: number;
    leftChar: string;
    right: number;
    rightChar: string;
  }[] = [];
  for (let i = 0; i < 32; i++) {
    rows.push({
      left: i,
      leftChar: alphabet[i]!,
      right: i + 32,
      rightChar: alphabet[i + 32]!,
    });
  }
  return rows;
})();
