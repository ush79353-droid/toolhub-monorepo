import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MORTALITY_RATE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'meaning', label: 'What does mortality rate mean?' },
  { id: 'types', label: 'What are the types of mortality rate?' },
  { id: 'how', label: 'How do I calculate the mortality rate?' },
  { id: 'mort-faq', label: 'FAQs' },
];

export const MORTALITY_RATE_FAQS: readonly FAQItem[] = [
  {
    question: 'What happens if the denominator is zero?',
    answer:
      'The rate is undefined. The calculator shows that message instead of inventing a zero rate.',
  },
  {
    question: 'Do the same counts mean the same rate in every mode?',
    answer:
      'No. Infant uses ×1,000 live births, maternal ×100,000 live births, proportionate ×100%, and crude/specific uses the selected population scale.',
  },
];
