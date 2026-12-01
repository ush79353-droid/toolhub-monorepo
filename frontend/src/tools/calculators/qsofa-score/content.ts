import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QSOFA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sepsis', label: 'Sepsis definition' },
  { id: 'creation', label: 'quickSOFA score creation' },
  { id: 'criteria', label: 'qSOFA criteria' },
  { id: 'how', label: 'How to use our qSOFA calculator?' },
  { id: 'qsofa-faq', label: 'FAQs' },
];

export const QSOFA_FAQS: readonly FAQItem[] = [
  {
    question: 'What score is high risk?',
    answer:
      'qSOFA ≥2 outside the ICU is associated with higher risk of poor outcomes in patients with suspected infection (Sepsis-3), but is not itself a sepsis diagnosis.',
  },
];
