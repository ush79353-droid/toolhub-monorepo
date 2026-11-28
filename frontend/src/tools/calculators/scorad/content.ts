import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SCORAD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What is atopic dermatitis?' },
  { id: 'how', label: 'How to use the SCORAD calculator?' },
  { id: 'scorad-faq', label: 'FAQs' },
];

export const SCORAD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the maximum SCORAD?',
    answer: '103 points (A=100, B=18, C=20): 100/5 + 7×18/2 + 20.',
  },
  {
    question: 'How is area calculated?',
    answer:
      'Each field is % of that region involved; rule-of-nines weights convert to whole-body A (0–100) without double-counting.',
  },
];
