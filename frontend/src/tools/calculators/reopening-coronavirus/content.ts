import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const REOPENING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What the calculator does' },
  { id: 'how', label: 'How to use the calculator' },
  { id: 'sir', label: 'SIR model and lockdown scenarios' },
  { id: 'outcomes', label: 'Possible reactions and outcomes' },
  { id: 'defeat', label: 'How to defeat an infection' },
  { id: 'disclaimer', label: 'Disclaimer, assumptions and approximations' },
  { id: 'reopen-faq', label: 'FAQs' },
];

export const REOPENING_FAQS: readonly FAQItem[] = [
  {
    question: 'Can I still run reopening projections here?',
    answer:
      'No. Live reopening calculations were retired after widespread reopening. Use the SIR Model educational calculator for epidemic dynamics instead.',
  },
];
