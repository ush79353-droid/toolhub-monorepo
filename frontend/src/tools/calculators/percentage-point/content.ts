import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pp-what', label: 'What is a percentage point?' },
  { id: 'pp-how', label: 'How do you calculate percentage points?' },
  { id: 'pp-diff', label: 'PP vs percent' },
  { id: 'pp-bps', label: 'Basis points' },
  { id: 'pp-apps', label: 'Real-world applications' },
  { id: 'pp-table', label: 'Examples table' },
  { id: 'pp-faq', label: 'FAQs' },
];

export const PP_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the difference between percentage points and percent?',
    answer:
      'Percentage points are the arithmetic difference between two percentages. Percent change is relative to the original percentage.',
  },
  {
    question: 'Are points the same as percentages?',
    answer:
      'No. From 20% to 25% is +5 percentage points, but a +25% relative increase.',
  },
  {
    question: 'What percentage is 150 basis points?',
    answer: '150 basis points equal 1.5 percentage points.',
  },
  {
    question: 'What is a 5 percentage point increase?',
    answer: 'Add five percentage points to the original rate — e.g. 20% to 25%.',
  },
  {
    question: 'How do I calculate percentage point difference?',
    answer: 'Subtract the initial percentage from the final: PP = P₂ − P₁.',
  },
  {
    question: 'Can percentage point differences be negative?',
    answer: 'Yes — a negative difference means a decrease.',
  },
  {
    question: 'What is a 10 percentage point decrease?',
    answer: 'Example: 40% to 30% is a 10 percentage point decrease.',
  },
  {
    question: 'How do percentage points work with interest rates?',
    answer:
      'Rate moves are often quoted in basis points (1 pp = 100 bps) to avoid confusing absolute and relative changes.',
  },
  {
    question:
      'What is the difference between a 2% increase and a 2 percentage point increase?',
    answer:
      '20% up 2% relatively → 20.4%. 20% up 2 percentage points → 22%.',
  },
  {
    question: 'How do I calculate percentage points from numerical values?',
    answer:
      'Convert each period to a percent (value ÷ total × 100), then subtract the percentages.',
  },
];
