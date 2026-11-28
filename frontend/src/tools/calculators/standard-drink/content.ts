import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const STANDARD_DRINK_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What is a standard drink?' },
  { id: 'how', label: 'How to use this calculator' },
  { id: 'regions', label: 'USA/Canada vs Australia/NZ' },
  { id: 'sd-faq', label: 'FAQs' },
];

export const STANDARD_DRINK_FAQS: readonly FAQItem[] = [
  {
    question: 'Why are USA and Canada grouped?',
    answer:
      'The UI groups them for convenience using the US 14 g definition. Canada’s official standard drink is 13.45 g ethanol — the calculator labels that approximation.',
  },
];
