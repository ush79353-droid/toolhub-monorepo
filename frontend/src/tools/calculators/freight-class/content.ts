import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FREIGHT_CLASS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'fc-what', label: 'What is the freight class?' },
  { id: 'fc-how', label: 'How do you calculate freight class?' },
  { id: 'fc-further', label: 'Further steps' },
];

export const FREIGHT_CLASS_FAQS: readonly FAQItem[] = [
  {
    question: 'What is freight class?',
    answer:
      'Freight class is an NMFC category used in US LTL shipping to group commodities for pricing. Density is a major factor; handling, stowability, and liability also matter.',
  },
  {
    question: 'How do I calculate freight density?',
    answer:
      'Convert dimensions to a consistent unit, compute volume (L×W×H), convert weight to pounds, then density = weight (lb) ÷ volume (ft³).',
  },
  {
    question: 'Does density alone determine NMFC class?',
    answer:
      'No. Density-based tables are a common starting estimate. Commodity-specific NMFC items and carrier rules can change the official class.',
  },
  {
    question: 'What does a lower freight class number mean?',
    answer:
      'Under density-only frameworks, denser shipments generally receive lower class numbers and often lower rates—commodity rules still apply.',
  },
];
