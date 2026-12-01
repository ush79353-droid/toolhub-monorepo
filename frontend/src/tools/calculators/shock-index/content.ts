import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SHOCK_INDEX_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how', label: 'How to calculate the shock index' },
  { id: 'modified', label: 'Modified formulas' },
  { id: 'age', label: 'Age shock index' },
  { id: 'si-faq', label: 'FAQs' },
];

export const SHOCK_INDEX_FAQS: readonly FAQItem[] = [
  {
    question: 'What is SI for HR 100 and BP 100/70?',
    answer: 'SI = 100/100 = 1; MAP = (100+140)/3 = 80; MSI = 100/80 = 1.25.',
  },
];
