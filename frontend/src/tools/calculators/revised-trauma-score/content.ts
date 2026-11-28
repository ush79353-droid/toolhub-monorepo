import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RTS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'patho', label: 'The pathophysiology of trauma' },
  { id: 'why', label: 'Why should we calculate RTS?' },
  { id: 'how', label: 'How to calculate RTS?' },
  { id: 'interp', label: 'RTS interpretation and survival probability' },
  { id: 'example', label: "Let's get an example!" },
  { id: 'rts-faq', label: 'FAQs' },
];

export const RTS_FAQS: readonly FAQItem[] = [
  {
    question: 'What is RTS for codes 4/4/4?',
    answer: 'Weighted RTS = 0.9368×4 + 0.7326×4 + 0.2908×4 = 7.8408.',
  },
];
