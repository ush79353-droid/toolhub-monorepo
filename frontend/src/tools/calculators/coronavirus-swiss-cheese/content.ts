import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SWISS_CHEESE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Coronavirus Protection — Swiss Cheese Model' },
  { id: 'model', label: 'Swiss cheese model explained' },
  { id: 'how', label: 'How this explainer works' },
  { id: 'swiss-cheese-faq', label: 'Frequently Asked Questions' },
];

export const SWISS_CHEESE_FAQS: readonly FAQItem[] = [
  {
    question: 'Does this calculate infection probability?',
    answer:
      'No. The screenshot-defined tool is a qualitative layers-of-protection explainer. It does not output a clinical infection probability.',
  },
  {
    question: 'Why start with all “No” answers?',
    answer:
      'That matches the reference defaults and shows the “not reduced in any way” baseline before layers are added.',
  },
];
