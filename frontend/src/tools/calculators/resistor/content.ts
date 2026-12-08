import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RESISTOR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'r-code', label: 'Resistor Color Code' },
  { id: 'r-sig', label: 'Significant Figure Component' },
  { id: 'r-mult', label: 'Multiplier' },
  { id: 'r-tol', label: 'Tolerance' },
  { id: 'r-temp', label: 'Temperature Coefficient' },
  { id: 'r-parallel', label: 'Resistors in Parallel' },
  { id: 'r-series', label: 'Resistors in Series' },
  { id: 'r-conductor', label: 'Resistance of a Conductor' },
  { id: 'r-faq', label: 'FAQs' },
];

export const RESISTOR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I read a 4-band resistor?',
    answer:
      'First two bands are digits, third is the multiplier, fourth is tolerance (often gold ±5% or silver ±10%).',
  },
  {
    question: 'What does brown-black-red-gold mean?',
    answer:
      'Digits 1 and 0, multiplier ×100 → 1,000 Ω with ±5% tolerance (950–1,050 Ω).',
  },
  {
    question: 'How is parallel resistance calculated?',
    answer:
      '1/Rtotal = 1/R1 + 1/R2 + … + 1/Rn. The total is always less than the smallest positive branch resistance.',
  },
  {
    question: 'How is series resistance calculated?',
    answer: 'Rtotal = R1 + R2 + … + Rn. The same current flows through each resistor.',
  },
  {
    question: 'What is conductor resistance?',
    answer:
      'For conductivity σ: R = L/(σ·A). For a round wire, A = π(d/2)² with length and diameter in meters.',
  },
  {
    question: 'Can gold or silver be digit bands?',
    answer:
      'No. Gold and silver are used for multipliers (×0.1 / ×0.01) and tolerances, not significant digits.',
  },
];
