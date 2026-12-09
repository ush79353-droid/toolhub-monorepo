import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AVG_PCT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'avg-pct-how', label: 'How to average percentages' },
  { id: 'avg-pct-what', label: 'What is an average percentage?' },
  { id: 'avg-pct-weighted', label: 'Weighted average of percentages' },
  { id: 'avg-pct-examples', label: 'Examples' },
  { id: 'avg-pct-when', label: 'When to use a weighted average' },
  { id: 'avg-pct-faq', label: 'FAQs' },
];

export const AVG_PCT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the average percentage?',
    answer:
      'It is the arithmetic mean of several percentage values: add them and divide by how many there are.',
  },
  {
    question: 'How do I calculate the average percentage?',
    answer:
      'For equal importance, use (P1 + P2 + … + Pn) ÷ n. Example: (80 + 90 + 70) ÷ 3 = 80%.',
  },
  {
    question: 'Can average percentages exceed 100%?',
    answer:
      'A mean of 0–100% inputs stays in that range. Growth rates or similar metrics can exceed 100% — enable the extended-range setting if you need that.',
  },
  {
    question: 'How do I add percentages together to get an average?',
    answer:
      'Sum the percentages, then divide by the count. Adding alone is not an average.',
  },
  {
    question: 'How can I calculate the average percentage in Excel?',
    answer:
      'Use AVERAGE(range) for a simple mean. For weights, use SUMPRODUCT(values, weights) / SUM(weights).',
  },
  {
    question: 'How do I find the average of 4 percentages?',
    answer:
      'Example: (85 + 90 + 75 + 80) ÷ 4 = 82.5%.',
  },
  {
    question: 'What is the difference between simple and weighted average?',
    answer:
      'Simple average treats every value equally. Weighted average scales each percentage by its relative importance (credits, sample size, or syllabus weight).',
  },
  {
    question: 'How do I calculate a weighted average percentage?',
    answer:
      'Compute Σ(percentage × weight) ÷ Σ(weights). Example: (80×20 + 90×30 + 70×50) ÷ 100 = 78%.',
  },
  {
    question: 'Can I average percentages with different sample sizes?',
    answer:
      'Yes — use sample sizes (or denominators) as weights so larger groups count more.',
  },
  {
    question: 'What is the difference between percentage points and percentage change?',
    answer:
      'Going from 40% to 50% is a 10 percentage-point rise, but a 25% relative change ((50−40)/40 × 100).',
  },
];
