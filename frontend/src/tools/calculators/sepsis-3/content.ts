import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SEPSIS3_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'def', label: 'Sepsis definition' },
  { id: 'criteria', label: 'Sepsis criteria' },
  { id: 'shock-def', label: 'Septic shock definition' },
  { id: 'shock-criteria', label: 'Septic shock criteria' },
  { id: 'implications', label: 'Sepsis calculator – implications' },
  { id: 'sepsis-faq', label: 'FAQs' },
];

export const SEPSIS3_FAQS: readonly FAQItem[] = [
  {
    question: 'Does qSOFA ≥2 equal sepsis?',
    answer:
      'No. qSOFA is a bedside risk screen. Sepsis-3 sepsis requires infection plus acute organ dysfunction (SOFA increase ≥2).',
  },
  {
    question: 'Is lactate exactly 2 mmol/L septic shock?',
    answer:
      'No. The septic-shock lactate criterion is >2 mmol/L (with vasopressors after adequate resuscitation). ≤2 includes exactly 2.',
  },
];
