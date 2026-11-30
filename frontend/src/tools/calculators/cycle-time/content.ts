import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CYCLE_TIME_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Cycle Time?' },
  { id: 'definition', label: 'Cycle Time Definition' },
  { id: 'formula', label: 'Cycle Time Formula' },
  { id: 'how-calc', label: 'How to Calculate Cycle Time' },
  { id: 'simple-ex', label: 'Simple Cycle Time Example' },
  { id: 'weekly', label: 'Weekly Cycle Time Calculation' },
  { id: 'net', label: 'Net Production Time Explained' },
  { id: 'vs-lead', label: 'Cycle Time vs Lead Time' },
  { id: 'vs-takt', label: 'Cycle Time vs Takt Time' },
  { id: 'vs-proc', label: 'Cycle Time vs Processing Time' },
  { id: 'capacity', label: 'How to Calculate Production Capacity' },
  { id: 'output', label: 'How to Calculate Output Rate' },
  { id: 'bottleneck', label: 'Production Bottlenecks and Cycle Time' },
  { id: 'reduce', label: 'How to Reduce Cycle Time' },
  { id: 'mfg', label: 'Cycle Time in Manufacturing' },
  { id: 'service', label: 'Cycle Time in Restaurants and Services' },
  { id: 'warehouse', label: 'Cycle Time in Warehousing' },
  { id: 'lean', label: 'Cycle Time in Lean Manufacturing' },
  { id: 'shifts', label: 'How to Compare Production Shifts' },
  { id: 'mistakes', label: 'Common Cycle Time Calculation Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'ct-faq', label: 'Frequently Asked Questions' },
];

export const CYCLE_TIME_FAQS: readonly FAQItem[] = [
  {
    question: 'What is cycle time?',
    answer:
      'Average time to complete one unit, often estimated as net production time ÷ units produced.',
  },
  {
    question: 'How do I calculate cycle time?',
    answer:
      'CT = Net Production Time / Units Produced. Convert all times to the same unit first.',
  },
  {
    question: 'What is the cycle time formula?',
    answer: 'Cycle Time = Net Production Time ÷ Units Produced.',
  },
  {
    question: 'What is a good cycle time?',
    answer:
      'It depends on demand (takt), process design, and quality constraints—there is no universal “good” number.',
  },
  {
    question: 'What is the difference between cycle time and takt time?',
    answer:
      'Cycle time is how fast you actually produce; takt is available time ÷ customer demand (required pace).',
  },
  {
    question: 'Is cycle time the same as lead time?',
    answer:
      'No. Lead time covers end-to-end elapsed time including waits; cycle time focuses on production pace per unit.',
  },
  {
    question: 'How do I calculate weekly cycle time?',
    answer:
      'Compute net weekly minutes after breaks/downtime, then divide by weekly units.',
  },
  {
    question: 'How do I calculate net production time?',
    answer:
      'Scheduled time minus breaks and downtime (when those are excluded from productive time).',
  },
  {
    question: 'Should breaks be included in cycle time?',
    answer:
      'This calculator deducts breaks from net time by default in weekly mode so CT reflects productive minutes.',
  },
  {
    question: 'Should downtime be included in cycle time?',
    answer:
      'Weekly mode deducts downtime from net time. Include it only if your definition treats it as productive.',
  },
  {
    question: 'How do I calculate production capacity?',
    answer: 'Capacity ≈ Available Time / Cycle Time. Floor for complete units.',
  },
  {
    question: 'How do I calculate units produced per hour?',
    answer: 'Output rate = 60 / cycle time in minutes.',
  },
  {
    question: 'How can I reduce cycle time?',
    answer:
      'Remove wait, rework, motion waste, and bottlenecks—measure before/after with the same boundaries.',
  },
  {
    question: 'What happens when cycle time exceeds takt time?',
    answer:
      'Measured pace is slower than demand pace for comparable periods—capacity risk, not proof the whole system fails.',
  },
  {
    question: 'How do I calculate cycle-time improvement?',
    answer:
      'Reduction% = (Old − New) / Old × 100. Output-rate increase% = (Old/New − 1) × 100.',
  },
  {
    question: 'How do I calculate cycle time for multiple shifts?',
    answer:
      'Per shift: time/units. Combined: Σ time / Σ units (weighted).',
  },
  {
    question: 'Can cycle time be zero?',
    answer:
      'Not for a meaningful average with positive units; zero/negative CT inputs are rejected.',
  },
  {
    question: 'What is the difference between cycle time and processing time?',
    answer:
      'Processing time is often touch time on a step; average CT from totals may include setup or queues depending on boundaries.',
  },
  {
    question: 'How does cycle time affect production output?',
    answer:
      'Shorter CT (same quality/boundaries) raises theoretical units per hour: rate = 1/CT.',
  },
  {
    question: 'How do I calculate production time from cycle time?',
    answer: 'T = CT × Q.',
  },
];
