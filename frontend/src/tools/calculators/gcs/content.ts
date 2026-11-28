import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GCS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What is the Glasgow Coma Scale?' },
  { id: 'when', label: 'When to use the GCS' },
  { id: 'how-to-use', label: 'How to use the Glasgow Coma Scale calculator' },
  { id: 'interpretation', label: 'Interpretation of GCS score' },
  { id: 'controversy', label: 'Controversy surrounding the GCS' },
  { id: 'gcs-faq', label: 'Frequently Asked Questions' },
];

export const GCS_FAQS: readonly FAQItem[] = [
  {
    question: 'When is the total blank?',
    answer:
      'The total appears only after eye, verbal, and motor are all numeric. Select or NT leaves the total blank while component notation (e.g., E4VNTM6) is still shown.',
  },
  {
    question: 'What do common severity bands mean?',
    answer:
      'Many teaching resources group GCS 13–15 as mild, 9–12 moderate, and ≤8 severe impairment. Local trauma protocols may differ.',
  },
];
