import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const APGAR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'APGAR Score Calculator' },
  { id: 'what', label: 'What is the APGAR score?' },
  { id: 'stand-for', label: 'What does APGAR stand for?' },
  { id: 'how', label: 'How to calculate the APGAR score' },
  { id: 'apgar-faq', label: 'Frequently Asked Questions' },
];

export const APGAR_FAQS: readonly FAQItem[] = [
  {
    question: 'What does the APGAR score measure?',
    answer:
      'It summarizes five newborn observations—Appearance, Pulse, Grimace, Activity, and Respiration—each scored 0, 1, or 2 for a total of 0–10.',
  },
  {
    question: 'Is an unanswered option the same as zero points?',
    answer:
      'No. You must choose a finding for every category. Leaving a radio group blank is not the same as selecting the 0-point description.',
  },
  {
    question: 'What heart-rate cut point is used for 2 points?',
    answer:
      'This calculator follows the primary Apgar / AAP convention: ≥100 beats per minute scores 2. Fewer than 100 scores 1; absent scores 0.',
  },
  {
    question: 'Are answers stored?',
    answer: 'No. Share uses the public page URL only.',
  },
];
