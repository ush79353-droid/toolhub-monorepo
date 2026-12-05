import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pe-what', label: 'What is password entropy?' },
  { id: 'pe-use', label: 'How to use this password entropy calculator' },
  { id: 'pe-formula', label: 'Password entropy formula' },
  { id: 'pe-examples', label: 'How to calculate password entropy: examples' },
  { id: 'pe-limits', label: 'Password entropy is not all that matters' },
  { id: 'pe-faq', label: 'FAQs' },
];

export const PE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I create a strong password?',
    answer:
      'Prefer long, randomly generated, unique passwords from a password manager. Avoid reuse and enable multi-factor authentication where available.',
  },
  {
    question: 'When is a password secure?',
    answer:
      'Security depends on entropy, uniqueness, how it is stored/hashed, rate limiting, MFA, and your threat model—not a single bit score alone.',
  },
  {
    question: 'How much entropy does my password have?',
    answer:
      'For a uniformly random string of length L from a pool of N symbols, H = L × log₂(N) bits. Human-chosen passwords usually fall short of that ceiling.',
  },
  {
    question: 'How many bits of entropy are good for a password?',
    answer:
      'As rough guidance: under ~36 bits is weak for many online accounts; 60+ bits is stronger for random secrets; 80+ bits is a common high bar. Context matters.',
  },
  {
    question: 'What is password entropy?',
    answer:
      'A measure (in bits) of how unpredictable a password is under a given generation model—here, uniform random draws from a character pool.',
  },
  {
    question: 'How is password entropy calculated?',
    answer:
      'Count unique symbols N in the allowed set, take password length L, then compute H = L × log₂(N). Combinations = N^L.',
  },
  {
    question: 'Does password length matter?',
    answer:
      'Yes—entropy scales linearly with L for a fixed pool. Doubling length roughly doubles bits for the same N.',
  },
  {
    question: 'Do symbols make passwords stronger?',
    answer:
      'They increase N when they expand the pool. Length often helps more than adding a few symbols to a short password.',
  },
  {
    question: 'What is the difference between entropy and complexity?',
    answer:
      'Complexity rules (must include a symbol, etc.) constrain format. Entropy estimates unpredictability under a randomness model.',
  },
  {
    question: 'Can a short random password be secure?',
    answer:
      'A short string from a huge random pool can still have decent bits, but longer secrets are safer margins against guessing and partial leaks.',
  },
  {
    question: 'What is brute-force password cracking?',
    answer:
      'Trying many candidate passwords (often offline against hashes). Search space size is related to N^L, but speed depends on hashing and hardware.',
  },
  {
    question: 'Why are randomly generated passwords stronger?',
    answer:
      'They better match the uniform-pool assumption. Humans favor patterns, words, and keyboard walks that shrink effective entropy.',
  },
  {
    question: 'Does using more character types always increase security?',
    answer:
      'More types raise N only if they add new unique symbols. Forced complexity without length can still yield weak human passwords.',
  },
];
