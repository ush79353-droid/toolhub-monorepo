import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  harmonicNumberExact,
  kahanSum,
  alternatingTerm,
  generalizedTerm,
  trimNum,
} from './calculation';
import { LN2 } from './types';

export const HS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'hs-what', label: 'What is a harmonic series?' },
  { id: 'hs-number', label: 'What is a harmonic number?' },
  {
    id: 'hs-alt',
    label: 'Alternating and generalized harmonic series',
  },
  { id: 'hs-apps', label: 'Applications of harmonic series' },
  { id: 'hs-formula', label: 'Harmonic series formula' },
  { id: 'hs-examples', label: 'Harmonic series calculation examples' },
  { id: 'hs-how', label: 'How to use our harmonic series calculator' },
  { id: 'hs-faq', label: 'FAQs' },
];

const H5 = harmonicNumberExact(5);
const H10 = harmonicNumberExact(10);
const H32 = kahanSum(1, 3, (k) => generalizedTerm(k, 2));
const A4 = kahanSum(1, 4, alternatingTerm);

export const EXAMPLES = {
  H5,
  H10,
  H32,
  A4,
  H5Label: trimNum(H5, 10),
  H10Label: trimNum(H10, 10),
  H32Label: trimNum(H32, 10),
  A4Label: trimNum(A4, 10),
  ln2Label: trimNum(LN2, 10),
} as const;

const first10 = Array.from({ length: 10 }, (_, i) => {
  const n = i + 1;
  return { n, H: harmonicNumberExact(n) };
});

export const HS_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the first 10 harmonic numbers?',
    answer: first10
      .map((r) => `H_${r.n} ≈ ${trimNum(r.H, 6)}`)
      .join('; '),
  },
  {
    question: 'How do you calculate the harmonic series from a fundamental rule?',
    answer:
      'Add reciprocal integers: H_n = 1 + 1/2 + … + 1/n. Each new term is 1/k for the next integer k.',
  },
  {
    question:
      'What is the difference between a harmonic series and a generalized harmonic series?',
    answer:
      'The standard series uses 1/k. The generalized form uses 1/k^p. The exponent p controls convergence of the infinite series (p > 1 converges).',
  },
  {
    question: 'What happens when the harmonic series is summed to infinity?',
    answer:
      'The infinite standard harmonic series diverges: partial sums grow without bound, roughly like ln(n) + γ, even though terms → 0.',
  },
  {
    question: 'What is the sum of the alternating harmonic series?',
    answer: `The infinite alternating harmonic series converges conditionally to ln(2) ≈ ${EXAMPLES.ln2Label}. Finite A_n are partial sums approaching that limit.`,
  },
  {
    question: 'Does the harmonic series converge?',
    answer:
      'The standard positive harmonic series diverges. Alternating harmonic converges (conditionally). Generalized p-series converges for p > 1.',
  },
  {
    question: 'What is the formula for the nth harmonic number?',
    answer: 'H_n = Σ_{k=1}^n 1/k.',
  },
  {
    question: 'Why is the harmonic series important in mathematics?',
    answer:
      'It is a classic divergent series, appears in analysis and number theory, and models slow logarithmic growth in algorithm analysis (e.g. harmonic numbers in expected comparisons).',
  },
  {
    question: 'Can a harmonic series calculator calculate any number of terms?',
    answer:
      'Practically, exact loops are capped for UI performance. Very large standard H_n may use a labeled Euler–Maclaurin approximation.',
  },
  {
    question: 'What is the difference between a partial sum and an infinite sum?',
    answer:
      'A partial sum stops at a finite n. An infinite sum is a limit of partial sums when it exists. This calculator always reports finite partial sums unless an infinite limit is noted separately.',
  },
];
