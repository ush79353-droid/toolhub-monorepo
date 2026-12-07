import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { vigenereTransform, normalizeKey } from './calculation';

export const VIG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'vig-what', label: 'What is the Vigenère cipher?' },
  {
    id: 'vig-encode',
    label: 'How to use a Vigenère cipher — Vigenère cipher encoder',
  },
  {
    id: 'vig-decode',
    label: 'How to decrypt a Vigenère cipher — Vigenère cipher decoder',
  },
  { id: 'vig-table', label: 'The Vigenère table' },
  {
    id: 'vig-how-to',
    label: 'How to use the Vigenère cipher calculator',
  },
  { id: 'vig-faq', label: 'FAQs' },
];

const hello = vigenereTransform('HELLO', normalizeKey('KEY'), 'encode').output;

export const VIG_FAQS: readonly FAQItem[] = [
  {
    question: 'How does a Vigenère cipher work?',
    answer:
      'It is a polyalphabetic substitution cipher. Each plaintext letter is shifted by a corresponding letter from a repeating keyword (A=0…Z=25), using C=(P+K) mod 26. Different key letters apply different Caesar shifts, which historically resisted simple frequency analysis better than a single Caesar cipher.',
  },
  {
    question: 'Is it possible to decode a Vigenère cipher without a key?',
    answer:
      'With enough ciphertext, classical cryptanalysis (Kasiski examination, Friedman test, frequency analysis per key position) can often recover the key. This calculator performs direct decryption only when you supply the key.',
  },
  {
    question: 'Who invented the Vigenère cipher?',
    answer:
      'The repeating-key polyalphabetic method was described by Giovan Battista Bellaso in the 16th century. Blaise de Vigenère later published a related autokey cipher; the simpler repeating-key variant became widely known as the “Vigenère cipher,” even though Bellaso’s earlier description matches the form taught today.',
  },
  {
    question: 'How can I encrypt text using the Vigenère cipher?',
    answer: `Enter plaintext and an alphabetic key, select Encode, and read the result. Example: HELLO with key KEY becomes ${hello}.`,
  },
  {
    question: 'Can I use spaces and punctuation?',
    answer:
      'Yes. Spaces, digits, and punctuation stay unchanged and do not advance the key. Only A–Z / a–z letters consume key characters.',
  },
  {
    question: 'Does uppercase or lowercase matter?',
    answer:
      'Output letters keep the case of each input letter. The key is normalized to uppercase for shifts and is case-insensitive.',
  },
  {
    question: 'Is the Vigenère cipher secure?',
    answer:
      'No for modern use. It was historically important and stronger than monoalphabetic ciphers, but it is not suitable for passwords, confidential messages, or any real security requirement. Prefer modern authenticated encryption (e.g. AES-GCM) for protecting data.',
  },
];
