import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CRT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'crt-what', label: 'What is the CRT?' },
  { id: 'crt-how', label: 'How does it work?' },
  { id: 'crt-formula', label: 'CRT formula' },
  { id: 'crt-method', label: 'How to solve' },
  { id: 'crt-examples', label: 'Examples' },
  { id: 'crt-table', label: 'Modular arithmetic table' },
  { id: 'crt-generalized', label: 'Generalized CRT' },
  { id: 'crt-apps', label: 'Applications' },
  { id: 'crt-faq', label: 'FAQs' },
];

export const CRT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the Chinese Remainder Theorem?',
    answer:
      'It solves systems of simultaneous congruences x ≡ aᵢ (mod mᵢ), giving a unique class of solutions when moduli are pairwise coprime (or compatible under the generalized form).',
  },
  {
    question: 'When can the Chinese Remainder Theorem be used?',
    answer:
      'Classical CRT needs pairwise coprime moduli. Generalized CRT allows non-coprime moduli when remainders agree modulo each gcd.',
  },
  {
    question: 'What is the formula for the Chinese Remainder Theorem?',
    answer:
      'With M = Π mᵢ, Mᵢ = M/mᵢ, and yᵢ = Mᵢ⁻¹ (mod mᵢ): x ≡ Σ aᵢ Mᵢ yᵢ (mod M).',
  },
  {
    question: 'How do I solve the Chinese Remainder Theorem?',
    answer:
      'List congruences, check coprimality or gcd compatibility, form M or LCM, compute inverses or combine pairwise, reduce, then verify.',
  },
  {
    question: 'Can the Chinese Remainder Theorem work with non-coprime numbers?',
    answer:
      'Yes — the generalized CRT requires gcd(m,n) | (b−a). The solution is unique modulo lcm(m,n).',
  },
  {
    question: 'What happens when congruences are incompatible?',
    answer:
      'No integer x can satisfy all equations at once. Example: x≡1 (mod 4) and x≡2 (mod 6) fail because gcd(4,6)=2 does not divide 1.',
  },
  {
    question: 'Is the Chinese Remainder Theorem solution unique?',
    answer:
      'Unique modulo the product of pairwise-coprime moduli, or modulo the LCM when the generalized case is compatible.',
  },
  {
    question: 'What is a modular inverse?',
    answer:
      'y is an inverse of a modulo m when a·y ≡ 1 (mod m). It exists iff gcd(a,m)=1.',
  },
  {
    question: 'What is the difference between congruence and equality?',
    answer:
      'x ≡ a (mod m) means m divides (x−a). Equality is the special case of identical values.',
  },
  {
    question: 'Can I use negative remainders?',
    answer:
      'Yes. Negative remainders normalize into [0, m). Example: −1 ≡ 4 (mod 5).',
  },
  {
    question: 'How do I verify a CRT solution?',
    answer:
      'Substitute x into each original congruence and check that the remainder matches aᵢ.',
  },
  {
    question: 'What are the real-world applications of CRT?',
    answer:
      'Cryptography, computer arithmetic, scheduling, coding theory, and number theory constructions.',
  },
];
