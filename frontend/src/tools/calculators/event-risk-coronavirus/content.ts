import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EVENT_RISK_CORONAVIRUS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'How dangerous are big events?' },
  { id: 'how-built', label: 'How did we build our event planning calculator?' },
  { id: 'stay-safer', label: 'How to stay safer in a crowd?' },
  { id: 'event-risk-faq', label: 'Frequently Asked Questions' },
];

export const EVENT_RISK_CORONAVIRUS_FAQS: readonly FAQItem[] = [
  {
    question: 'What does “expected infected attendees” mean?',
    answer:
      'It is attendance × estimated local prevalence — a fractional expectation for illustration, not a guarantee that exactly that many people will be infected, and not a forecast of secondary spread at the venue.',
  },
  {
    question: 'Why are live locations retired?',
    answer:
      'Early-pandemic county/state prevalence feeds are no longer maintained on this page. Use archival example prevalences or enter a custom percent and read the stated date/geography assumptions.',
  },
];
