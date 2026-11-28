import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NEDOCS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'about', label: 'The National Emergency Department Overcrowding Scale (NEDOCS)' },
  { id: 'formula', label: 'How do you calculate NEDOCS score?' },
  { id: 'interpret', label: 'How do you interpret NEDOCS score?' },
  { id: 'nedocs-faq', label: 'FAQs' },
];

export const NEDOCS_FAQS: readonly FAQItem[] = [
  {
    question: 'Which wait time uses 0.93 vs 5.64?',
    answer:
      'Per Weiss 2004 / MDCalc mapping: 0.93 multiplies the longest admit/boarding wait (hours); 5.64 multiplies the longest waiting-room / door-to-bed wait (hours).',
  },
  {
    question: 'What if ED or hospital beds are zero?',
    answer:
      'The score is undefined because the formula divides by those bed counts.',
  },
];
