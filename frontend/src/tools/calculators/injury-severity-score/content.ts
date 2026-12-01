import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ISS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What is the Injury Severity Score?' },
  { id: 'how', label: 'How is ISS calculated?' },
  { id: 'ais', label: 'Abbreviated Injury Scale regions' },
  { id: 'iss-faq', label: 'Frequently Asked Questions' },
];

export const ISS_FAQS: readonly FAQItem[] = [
  {
    question: 'How is ISS computed?',
    answer:
      'Square the three highest AIS scores across the six body regions and sum them. Any AIS 6 yields ISS 75.',
  },
  {
    question: 'Are AIS labels clinical coding?',
    answer:
      'Labels here are abbreviated teaching descriptions. Clinical documentation requires licensed AIS coding.',
  },
];
