import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FLT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'flt-what', label: "What is Fermat's Little Theorem?" },
  { id: 'flt-examples', label: 'Worked examples' },
  { id: 'flt-inverse', label: 'Modular inverses' },
  { id: 'flt-prime', label: 'Primality testing' },
  { id: 'flt-how', label: 'How to use this calculator' },
  { id: 'flt-props', label: 'Properties' },
  { id: 'flt-faq', label: 'FAQs' },
];

export const FLT_FAQS: readonly FAQItem[] = [
  {
    question: "What is Fermat's Little Theorem?",
    answer:
      'If p is prime and gcd(a,p)=1, then a^(p−1) ≡ 1 (mod p). Equivalently, a^p ≡ a (mod p) for every integer a.',
  },
  {
    question: "What is the formula for Fermat's Little Theorem?",
    answer: 'a^(p−1) ≡ 1 (mod p) when p is prime and p does not divide a.',
  },
  {
    question: "What is the difference between Fermat's Little Theorem and Fermat's Last Theorem?",
    answer:
      "Little Theorem is about modular powers. Last Theorem says xⁿ+yⁿ=zⁿ has no positive integer solutions for n>2 — a different result.",
  },
  {
    question: 'Why must p be prime?',
    answer:
      'The classical statement requires a prime modulus. For composite moduli the congruence can fail.',
  },
  {
    question: 'What happens when a is divisible by p?',
    answer:
      'The form a^(p−1)≡1 does not apply. The general identity a^p ≡ a (mod p) still holds for prime p.',
  },
  {
    question: "How do I calculate a modular inverse using Fermat's Little Theorem?",
    answer: 'When gcd(a,p)=1, a⁻¹ ≡ a^(p−2) (mod p).',
  },
  {
    question: "How do I use Fermat's Little Theorem to test primality?",
    answer:
      'If a^(n−1) ≢ 1 (mod n) for some a coprime to n, then n is composite. If it equals 1, n is only a probable prime for that base.',
  },
  {
    question: "Can Fermat's Little Theorem prove that a number is prime?",
    answer:
      'No. Passing Fermat tests does not prove primality; Carmichael numbers can fool many bases.',
  },
  {
    question: 'What is 19^10 mod 11?',
    answer:
      '19 ≡ 8 (mod 11), and since 11 is prime and gcd(8,11)=1, 8^10 ≡ 1 (mod 11).',
  },
  {
    question: "When was Fermat's Little Theorem proved?",
    answer:
      'Fermat stated it in the 17th century; Euler later gave a rigorous proof and generalizations.',
  },
  {
    question: "What is the relationship between Fermat's Little Theorem and modular arithmetic?",
    answer:
      'It reduces high powers modulo a prime without expanding the full integer power.',
  },
  {
    question: 'What are Carmichael numbers?',
    answer:
      'Composite numbers n that satisfy a^(n−1) ≡ 1 (mod n) for every a coprime to n — Fermat pseudoprimes to all such bases.',
  },
];
