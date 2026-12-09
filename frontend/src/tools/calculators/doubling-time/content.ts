import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DBL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dbl-what', label: 'What is doubling time?' },
  { id: 'dbl-formula', label: 'Doubling time formula' },
  { id: 'dbl-limits', label: 'Limitations' },
  { id: 'dbl-example', label: 'How to calculate — example' },
  { id: 'dbl-apps', label: 'Practical applications' },
  { id: 'dbl-table', label: 'Comparison table' },
  { id: 'dbl-faq', label: 'FAQs' },
];

export const DBL_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the doubling time of a population?',
    answer:
      'It is how long a population takes to become twice its current size under a stated constant growth model.',
  },
  {
    question: 'How do you calculate the doubling time?',
    answer:
      'For discrete compounding use t = ln(2) / ln(1+r) with r as a decimal growth rate per period.',
  },
  {
    question: 'What is the rule of 70?',
    answer:
      'Approx doubling time ≈ 70 ÷ annual percent growth. Useful for small rates; the ln formula is exact for discrete compounding.',
  },
  {
    question:
      'How long does it take for a population of E. coli bacteria to double in size?',
    answer:
      'It depends on temperature, nutrients, and strain — often tens of minutes in lab conditions, not a single universal number.',
  },
  {
    question:
      'How long does it take for an investment with a 2% interest rate per year to double?',
    answer:
      'With annual discrete compounding: t = ln(2)/ln(1.02) ≈ 35.00 years.',
  },
  {
    question: 'Does a higher growth rate reduce doubling time?',
    answer: 'Yes. Growth rate and doubling time move inversely under these models.',
  },
  {
    question: 'Can doubling time be negative?',
    answer:
      'No. Negative growth is decline (half-life style decay), not doubling.',
  },
  {
    question: 'What is the difference between doubling time and half-life?',
    answer:
      'Doubling time is for growth to 2×. Half-life is for decay to ½. Related math, opposite direction.',
  },
  {
    question: 'What is continuous exponential growth?',
    answer:
      'Growth modeled as N = N₀ e^(rt). Continuous doubling time is t = ln(2)/r.',
  },
  {
    question: 'How can I calculate doubling time online?',
    answer:
      'Enter the percent growth (or known doubling time for reverse mode) in this Omega calculator and read the result and steps.',
  },
];
