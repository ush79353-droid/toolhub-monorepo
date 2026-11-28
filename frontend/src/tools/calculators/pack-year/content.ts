import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PACK_YEAR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how', label: 'How to calculate the pack years' },
  { id: 'example', label: 'Example of pack year calculation' },
  { id: 'details', label: 'Pack and smoking details information' },
  { id: 'py-faq', label: 'FAQs' },
];

export const PACK_YEAR_FAQS: readonly FAQItem[] = [
  {
    question: 'What is 10 cigarettes/day for 20 years?',
    answer: 'With a 20-cigarette pack: (10 ÷ 20) × 20 = 10 pack-years.',
  },
];
