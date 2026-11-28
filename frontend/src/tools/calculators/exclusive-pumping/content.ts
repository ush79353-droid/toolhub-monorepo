import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EXCLUSIVE_PUMPING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What is exclusive pumping?' },
  { id: 'how-to-pump', label: 'How to pump breast milk' },
  { id: 'advantages', label: 'Advantages of exclusively pumping' },
  { id: 'schedule', label: 'Pumping schedule' },
  { id: 'how-to-use', label: 'How to use the exclusive pumping calculator' },
  { id: 'tips', label: 'Tips to increase your milk supply' },
  { id: 'storage', label: 'Where and how to store the breast milk' },
  { id: 'exclusive-pumping-faq', label: 'Frequently Asked Questions' },
];

export const EXCLUSIVE_PUMPING_FAQS: readonly FAQItem[] = [
  {
    question: 'How is “you will stop pumping in…” calculated?',
    answer:
      'Horizon days = (target age − current age) in months × (365.25/12). Volume needed = horizon × (milk needed per day + buffer). Pumping days = max(0, (volume needed − existing stash) / milk pumped per day). Daily surplus (pumped − consumed) is shown separately.',
  },
  {
    question: 'Is the intake estimate a prescription?',
    answer:
      'No. The age-band mL/kg/day table is an educational guide. Follow your pediatrician or lactation consultant for feeding plans.',
  },
];
