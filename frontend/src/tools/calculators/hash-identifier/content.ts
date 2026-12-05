import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'hi-what', label: 'What is a hash?' },
  { id: 'hi-functions', label: 'What are hash functions?' },
  { id: 'hi-tables', label: 'Hash tables' },
  { id: 'hi-identify', label: 'How do I identify a hash function?' },
  { id: 'hi-use', label: "How to use Omega's hash identifier" },
  { id: 'hi-encrypt', label: 'Is hashing the same as encryption?' },
  { id: 'hi-algos', label: 'Common hash algorithms' },
  { id: 'hi-limits', label: 'Hash identification limitations' },
  { id: 'hi-faq', label: 'FAQs' },
];

export const HI_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the most popular hash types?',
    answer:
      'Common digests include MD5, SHA-1, SHA-256, SHA-512, and SHA-3. Password storage more often uses bcrypt, scrypt, or Argon2 rather than raw MD5/SHA.',
  },
  {
    question: 'What are pseudorandom numbers?',
    answer:
      'Pseudorandom generators produce sequences that look random from a seed. Cryptographically secure RNGs resist prediction; ordinary PRNGs may not.',
  },
  {
    question: 'Which hash types are recommended for cryptography?',
    answer:
      'Prefer SHA-2 or SHA-3 for general digests, HMAC for keyed integrity, and dedicated password KDFs (Argon2, bcrypt, scrypt) for passwords. Avoid MD5/SHA-1 for collision resistance.',
  },
  {
    question: 'What is salt in passwords?',
    answer:
      'A salt is unique random data mixed into a password before hashing so identical passwords produce different digests and defeat precomputed rainbow tables.',
  },
  {
    question: 'Can a hash be reversed?',
    answer:
      'Cryptographic hashes are designed as one-way: you cannot decrypt a digest. Attackers may guess inputs until a matching digest appears.',
  },
  {
    question: 'Can two different inputs produce the same hash?',
    answer:
      'Yes—that is a collision. Strong modern hashes make finding collisions computationally hard; broken algorithms like MD5 do not.',
  },
  {
    question: 'How does a hash identifier work?',
    answer:
      'It validates format, measures digest length, lists algorithms that emit that size, and recognizes structured encodings (bcrypt, Argon2). Length alone is ambiguous.',
  },
  {
    question: 'What is the difference between MD5 and SHA-256?',
    answer:
      'MD5 produces 128-bit digests and is collision-broken. SHA-256 produces 256-bit digests and remains widely used for integrity when applied correctly.',
  },
  {
    question: 'Can Hash Identifier identify every hash?',
    answer:
      'No. Truncated digests, custom lengths, and unknown encodings may not match. Even matched lengths remain possible candidates, not proofs.',
  },
  {
    question: 'Is hashing the same as encryption?',
    answer:
      'No. Hashing is one-way with a fixed-length digest. Encryption is reversible with a key and protects confidentiality.',
  },
];
