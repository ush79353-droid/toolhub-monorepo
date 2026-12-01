import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MAINTENANCE_FLUIDS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'How to use pediatric maintenance fluids calculator?' },
  { id: 'holliday-segar', label: 'Holliday-Segar method and 4-2-1 rule' },
  { id: 'example', label: 'How to use MIVF calculator — practical example' },
  { id: 'bolus', label: 'Pediatric fluid bolus' },
  { id: 'mf-faq', label: 'FAQs' },
];

export const MAINTENANCE_FLUIDS_FAQS: readonly FAQItem[] = [
  {
    question: 'Is hourly flow simply daily maintenance ÷ 24?',
    answer:
      'No. This calculator reports daily Holliday–Segar mL/24 h separately from the 4–2–1 hourly convention. At 20 kg, daily is 1500 mL and 4–2–1 is 60 mL/h, while 1500÷24 = 62.5 mL/h.',
  },
  {
    question: 'What bolus factor is shown?',
    answer:
      'An educational 20 mL/kg isotonic bolus volume. Protocols may use 10 mL/kg or other volumes depending on indication — confirm locally before any administration.',
  },
];
