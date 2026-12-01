import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PEDIATRIC_BLOOD_VOLUME_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'why', label: 'Why is pediatric blood volume useful?' },
  { id: 'how', label: 'How is the blood volume estimated in pediatrics?' },
  { id: 'pbv-faq', label: 'FAQs' },
];

export const PEDIATRIC_BLOOD_VOLUME_FAQS: readonly FAQItem[] = [
  {
    question: 'How much blood does a 7-month 16 lb baby have?',
    answer:
      'About 544 mL: convert 16 lb ≈ 7.26 kg, then × 75 mL/kg (child older than 3 months).',
  },
  {
    question: 'What factors are used?',
    answer:
      'Premature 100, <3 months 85, >3 months 75, male adolescent 70, female adolescent 65 mL/kg.',
  },
];
