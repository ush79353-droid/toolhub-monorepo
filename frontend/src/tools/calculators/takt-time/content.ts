import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TAKT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'takt-what', label: 'What is takt time?' },
  { id: 'takt-history', label: 'History of the takt time concept' },
  { id: 'takt-formula', label: 'Takt time formula' },
  {
    id: 'takt-how',
    label: 'How to calculate takt time using our calculator?',
  },
  { id: 'takt-example', label: 'Takt time calculation example' },
];

export const TAKT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is takt time?',
    answer:
      'The maximum time allowed to produce one unit (or batch) to meet customer demand within available productive time: available time ÷ demand.',
  },
  {
    question: 'How is takt time different from cycle time?',
    answer:
      'Takt is the required pace set by demand. Cycle time is how long a process actually takes. To meet demand, cycle time should be ≤ takt time.',
  },
  {
    question: 'Should breaks be included in available time?',
    answer:
      'No—use productive time after planned breaks and non-production periods. Weekly mode subtracts daily break hours automatically.',
  },
];
