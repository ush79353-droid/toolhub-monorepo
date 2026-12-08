import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CLASSROOM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'cls-how',
    label: 'How to use the classroom spacing calculator?',
  },
  { id: 'cls-safety', label: 'Safety and organizational concerns' },
  { id: 'cls-precautions', label: 'What precautions can schools take?' },
  { id: 'cls-cando', label: 'What can I do?' },
];

/** FAQs optional; guide owns narrative — keep empty for page shell. */
export const CLASSROOM_FAQS: readonly FAQItem[] = [];
