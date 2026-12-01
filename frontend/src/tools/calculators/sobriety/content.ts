import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOBRIETY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how', label: 'How long have I been sober?' },
  { id: 'method', label: 'How the duration is calculated' },
  { id: 'sob-faq', label: 'FAQs' },
];

export const SOBRIETY_FAQS: readonly FAQItem[] = [
  {
    question: 'How are years, months, and days counted?',
    answer:
      'The calculator subtracts the sobriety date from the current date using civil calendar arithmetic: whole years first, then months, then remaining days with month-end borrow (same rule as Omega tenure duration).',
  },
];
